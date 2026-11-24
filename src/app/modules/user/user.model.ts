import mongoose, { Schema } from 'mongoose';
import { Tuser } from './user.interface';
import validator from 'validator';

 

const userSchema = new Schema<Tuser>({
    userName: {
        type: String,
        default: `User_${(Math.random() * 100).toString().split('.')[1]}`,
        trim: true,
        minlength: [3, 'Full name must be at least 3 characters'],
        maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: [true, 'this user already exist'],
        validate: [validator.isEmail, 'Invalid email format'],
    },
    password: {
        type: String,
        minlength: [8, 'Password must be at least 8 characters'],
        match: [
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/,
            'Password must include uppercase, lowercase, number, and special character'
        ],
    },
    number: {
        type: Number,
        default: 0,
        trim : true
    },
    profileImage: {
        type: String,
        default: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1780901956/vkp6r6chcjqncbzkcieh.jpg',
        validate: {
            validator: function (value: string) {
                return /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif))$/.test(value);
            },
            message: 'Invalid profile image URL',
        },
    },
    gender: {
        type: String,
        enum: {
            values: ['male', 'female', 'others'],
            message : '{VALUE} is not valid enum'
        },
        default : 'male'
    },
    savedProducts: {
        type: [Schema.Types.ObjectId],
        ref: 'products',
        default: [],
    },
    role: {
        type: String,
        default: 'user'
    },
    isActive: { type: Boolean, default: true, },
    isDeleted: { type: Boolean, default: false, },
    isEmailVerified: { type: Boolean, default: false, },
    remember:{type:Boolean, default:true}
}, { timestamps: true, strict: 'throw' })




const userModel = mongoose.model<Tuser>('users', userSchema);

export default userModel


