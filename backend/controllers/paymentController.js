import Razorpay from 'razorpay';

export const createPayment = async(req,res)=>{
    const instance = new Razorpay({
        key_id:process.env.RAZORPAY_KEY,
        key_secret:process.env.RAZORPAY_SECRET
    });

    const options = { amount:req.body.amount*100, currency:"INR" };
    const order = await instance.orders.create(options);
    res.json(order);
};
