const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      sparse: true, // multiple null/missing values allow karne ke liye (unique ke saath)
      unique: true,
    },
    mobile: {
      type: String,
      trim: true,
      sparse: true,
      unique: true,
    },
    password:{
        type : String,
        required : true,
        trim: true 
    }
  },
  { timestamps: true }
);

// Kam se kam email ya mobile mein se ek hona chahiye

userSchema.pre('validate', function () {
  const hasEmail = Boolean(this.email && this.email.trim());
  const hasMobile = Boolean(this.mobile && this.mobile.trim());

  if (!hasEmail && !hasMobile) {
    this.invalidate(
      'email',
      'Email ya mobile number mein se kam se kam ek zaroori hai.'
    );
  }
});

module.exports = mongoose.model('User', userSchema);
