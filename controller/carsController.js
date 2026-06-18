const Car = require("../models/Car");

exports.createCar = async(req,res)=>{
    try{

        const car = await Car.create(req.body);

        res.status(201).json({
            message:"Car Created Successfully",
            car
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};


exports.getCars = async(req,res)=>{
    try{

        const cars = await Car.find();

        res.status(200).json({
            count:cars.length,
            cars
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

// GET ONE

exports.getCarById = async(req,res)=>{
    try{

        const car = await Car.findById(req.params.id);

        if(!car){
            return res.status(404).json({
                message:"Car Not Found"
            });
        }

        res.status(200).json(car);

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

// UPDATE

exports.updateCar = async(req,res)=>{
    try{

        const car = await Car.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        if(!car){
            return res.status(404).json({
                message:"Car Not Found"
            });
        }

        res.status(200).json({
            message:"Car Updated Successfully",
            car
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

// DELETE

exports.deleteCar = async(req,res)=>{
    try{

        const car = await Car.findByIdAndDelete(req.params.id);

        if(!car){
            return res.status(404).json({
                message:"Car Not Found"
            });
        }

        res.status(200).json({
            message:"Car Deleted Successfully"
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};