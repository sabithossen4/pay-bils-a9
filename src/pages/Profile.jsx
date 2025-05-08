import React, { use } from "react";
import { AuthContex } from "../provider/AuthProvider";
import { GiClick } from "react-icons/gi";
import { useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

const Profile = () => {
  const { user,updateUser,setUser } = use(AuthContex);
  
  const location = useLocation();
  // console.log(location);

  const navigate = useNavigate();

    const handelProfileUpdate = (e) =>{
      // e.preventDefault();
    const form = e.target;
    const name=form.name.value;
    const photo =form.photo.value;  
    
    // console.log(name,photo);


    updateUser({displayName: name,photoURL:photo}).then(() => {
      setUser({...user,displayName: name,photoURL:photo});
      navigate(`${location.state? location.state : "/profile"}`);
      toast.success("Register Successfully");
    }).catch((error) =>{
      console.log(error);
      setUser(user)
    });


    }

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-100px)] bg-cyan-950">      
        <div className="relative">
          <div className="max-w-full">
              <img
                    className="rounded-full w-[250px]"
                    src={`${user.photoURL ? user.photoURL : "/user.png"}`} alt="Not Found Image"
              />
          </div>
          <h1 className="text-center py-6 font-bold text-xl text-amber-100">{user && user.displayName}</h1>

          <div className="dropdown absolute right-0 bottom-20">
            <div tabIndex={0} role="button" className=" cursor-pointer">
              <div className="cursor-pointer rounded-full text-xl btn btn-primary">
                <GiClick />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="  menu menu-sm dropdown-content rounded-box  z-1 mt-3 w-52 p-2 right-0 shadow  "
            >
              <div className="card-body mt-4">
                <form onSubmit={handelProfileUpdate} className="fieldset">
                  <label className="label text-amber-50">Name</label>
                  <input
                    type="text"
                    className="input"
                    name="name"
                    placeholder="Name"
                    required
                  />

                  <label className="label text-amber-50">Photo URL</label>
                  <input
                    type="text"
                    name="photo"
                    className="input"
                    placeholder="Photo URL"
                    required
                  />

                  <div></div>
                  <button type="submit" className="btn btn-neutral mt-4">
                  Update Information
                  </button>
                </form>
              </div>
            </ul>
          </div>
        </div>

      </div>

    
  );
};

export default Profile;
