const User=require("../model/User")

//add user

const addUser = async(req,res)=>{
    try{
        const userdata=await User.create(req.body);

        if(userdata){
            return res.status(200).json({Message:"User data added successfully"})
        }

        return res.status(400).json({Message:"User data not added to database"})
    } catch(error){
        return res.status(500).json({Message:"Error in adding user data",error:error.message})
    }
}


//get users

const getUsers = async (req, res) => {
    try {
        const userdata = await User.find();
        if (userdata) {
            return res.status(200).json({ message: "data fetched successfully", data: userdata });
        }
        return res.status(404).json({ message: "No data found" });
    } catch (error) {
        return res.status(500).json({ Message: error.message });
    }
}


//single user

const getUser = async (req, res) => {
    try {   
        const user = await User.findById(req.params.id);
        if (user) {
            return res.status(200).json({ message: "data fetched successfully", user });
        }
        return res.status(404).json({ message: "data not listed" });
    } catch (error) {
        return res.status(500).json({ Message: error.message });
    }
}


//update user

const updateUser = async (req, res) => {
    try {
        const updated=await User.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if(updated)return res.status(200).json({ message:" data updated" });

        return res.status(400).json({ message: "data not updated" });
    }catch(error) {
        return res.status(500).json({ Message: error.message });
    }
}

//delete user

const deleteUser = async (req, res) => {
    try {
        const deleted = await User.findByIdAndDelete(req.params.id);
        if (deleted) return res.status(200).json({ message: "data deleted" });
        return res.status(400).json({ message: "data not deleted" });
    } catch (error) {
        return res.status(500).json({ Message: error.message });
    }
}
module.exports = { addUser, getUsers, getUser,updateUser,deleteUser };