import mongoose from "mongoose";
import bcrypt from 'bcryptjs';
const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:[true,'Please provide a username'],
        unique:true,
        trim:true,
        minLength:[3,'Username must be at least 3 characters long']
    },
    email: {
        type: String,
        required: [true, "Please provide an email"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/,"Please provide a valid email address"]
    },
    password: {
        type:String,
        required:[true,'Please provide a password'],
        minLength:[6,'Password must be at least 6 characters long'],
        select : false
    },
    profileImage:{
        type:String,
        default:null
    },
    lastLoginDate: {
        type: Date,
        default: null
    },
    loginDates: {
        type: [Date],
        default: []
    },
    currentStreak: {
        type: Number,
        default: 0
    },
    longestStreak: {
        type: Number,
        default: 0
    }
},
    {
        timestamps:true
    }
);

//Hash password before saving
userSchema.pre('save', async function(){
    if(!this.isModified('password')){
        return;
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password,salt);
});
// compare password method
userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword,this.password);
};

// Update streak on login
userSchema.methods.updateStreak = function() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastLogin = this.lastLoginDate ? new Date(this.lastLoginDate) : null;
    
    if (lastLogin) {
        lastLogin.setHours(0, 0, 0, 0);
        const diffTime = today - lastLogin;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) {
            // Same day login, no change
            return;
        } else if (diffDays === 1) {
            // Consecutive day
            this.currentStreak += 1;
        } else {
            // Streak broken
            this.currentStreak = 1;
        }
    } else {
        // First login
        this.currentStreak = 1;
    }
    
    // Update longest streak
    if (this.currentStreak > this.longestStreak) {
        this.longestStreak = this.currentStreak;
    }
    
    // Update last login date
    this.lastLoginDate = today;
    
    // Add to login dates array (keep last 365 days)
    if (!this.loginDates.some(date => {
        const d = new Date(date);
        d.setHours(0, 0, 0, 0);
        return d.getTime() === today.getTime();
    })) {
        this.loginDates.push(today);
        // Keep only last 365 days
        if (this.loginDates.length > 365) {
            this.loginDates = this.loginDates.slice(-365);
        }
    }
};

const User = mongoose.model('User',userSchema);
export default User;