const mongoose=require("mongoose");
const bcrypt=require("bcryptjs")

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"name is required to create an account"]
    },
    email:{
        type:String,
        unique:[true,"email should be unique"],
        required:[true,"email is required to create an account"],
        trim:true,
        lowercase:true,
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/,"email should be valid"]
    },
    password:{
        type:String,
        require:[true,"password is required"],
        select:false,
        match:[/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"password formal should be valid"]
    }
    
},{
    timestamps:true
})

userSchema.pre("save",async function () {
    if(!this.isModified("password")){
        return 
    }
    const hash=await bcrypt.hash(this.password,10);
    this.password=hash;
    
})

userSchema.methods.comparePassword=async function (password) {
    return await bcrypt.compare(password,this.password);
}

const userModel=mongoose.model("user",userSchema);

module.exports=userModel;