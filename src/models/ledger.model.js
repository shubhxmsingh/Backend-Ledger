const mongoose = require('mongoose');
const ledgerSchema = new mongoose.Schema({
    account:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"transaction must be associated with a account"],
        index:true,
        immutable:true,
    },
    amount:{
        type:Number,
        required:[true,"amount is required"],
        min:[0,"amount should be greater than 0"]
    },
    type:{
        type:String,
        enum:{
            values:["CREDIT","DEBIT"],
            message:"type can be either CREDIT or DEBIT"
        },
        required:[true,"type is required"]
        
    },transaction:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"transaction",
        required:[true,"transaction must be associated with a transaction"],
        index:true,
        immutable:true,
    }
},{
    timestamps:true
})

function preventLedgerModification() {
    throw new Error("Ledger entries cannot be modified or deleted");
}

ledgerSchema.pre('updateOne', preventLedgerModification);
ledgerSchema.pre('deleteOne', preventLedgerModification);
ledgerSchema.pre('findOneAndUpdate', preventLedgerModification);
ledgerSchema.pre('findOneAndDelete', preventLedgerModification);
ledgerSchema.pre('remove', preventLedgerModification);
ledgerSchema.pre('deleteMany', preventLedgerModification);
ledgerSchema.pre('updateMany', preventLedgerModification);








const ledgerModel=mongoose.model("ledger",ledgerSchema);

module.exports=ledgerModel;