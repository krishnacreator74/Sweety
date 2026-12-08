import { FlowButton } from "../components/ui/FlowButton";

function Register(){

    return (
        <div className="flex flex-col items-center min-h-screen bg-[#eaede9] justify-center">
            <div className="flex flex-col items-center p-5 gap-2 ">
                <h1 className="text-green-800 text-3xl">Sweety</h1>
                <p className="text-xs">YOUR HEALTH, IN YOUR HANDS</p>
            </div>
            <div className="flex flex-col items-center justify-center border p-5 gap-4 rounded-xl bg-[#fbfdf9] border-white w-[90%] max-w-sm ">
                
                <div className="flex flex-col gap-2 items-center">
                    <h1 className="text-3xl">Welcome</h1>
                    
                    <p className="text-xs text-gray-500">Sign up to start tracking your health.</p>
                </div>

                <div className="flex flex-col w-full">
    
                    <h1 className="px-1 pb-1 text-sm font-medium">Name</h1>
                    <input type = "name" placeholder = "Enter your name" className=" border w-full rounded-lg px-3 py-2 text-gray-800"/>
                    
                </div>

                <div className="flex flex-col w-full">
    
                    <h1 className="px-1 pb-1 text-sm font-medium">Email address</h1>
                    <input type = "email" placeholder = "you@example.com" className=" border w-full rounded-lg px-3 py-2 text-gray-800"/>
                    
                </div>

                <div className="flex flex-col w-full">
    
                    <h1 className="pb-1 px-1 text-sm font-medium">Password</h1>
                    <input type = "password" placeholder = "Enter your password" className=" border w-full rounded-lg px-3 py-2 text-gray-800"/>
                    
                </div>

                <div className="flex flex-col w-full">
    
                    <h1 className="pb-1 px-1 text-sm font-medium">Confirm password</h1>
                    <input type = "password" placeholder = "Confirm your password" className=" border w-full rounded-lg px-3 py-2 text-gray-800"/>
                    
                </div>
                

                <FlowButton text = "Sign up"/>

            </div>
        </div>
    )

}

export default Register