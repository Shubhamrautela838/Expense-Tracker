
const IncomeSchema= require("../models/incomeModel")


exports.addIncome = async (req, res) => {
    const {title, amount, category, description, date}  = req.body

    const income = IncomeSchema({
        title,
        amount,
        category,
        description,
        date
    })
    console.log(income)

    try {
        //validations
        if(!title || !category || !description || !date){
            return res.status(400).json({message: 'All fields are required!'})
        }
        if(amount <= 0 || !amount === 'number'){
            return res.status(400).json({message: 'Amount must be a positive number!'})
        }
        await income.save()
        res.status(200).json({message: 'Income Added'})
    } catch (error) {
        res.status(500).json({message: 'Server Error'})
    }

    
}

exports.getIncomes= async(req,res)=>{
    try {
        const incomes = await IncomeSchema.find().sort({createdAt:-1})
        res.status(200).json(incomes)
    } catch (error) {
        res.status(500).json({message:'server error'})
    }

}

exports.deleteIncome= async(req,res)=>{
    try{
      const {id}= req.params
      await IncomeSchema.findByIdAndDelete(id)
        res.status(200).json({message:"delete successfully"})
      
    }
    catch(error){
        res.status(500).json({message:"server error"})
    }
}