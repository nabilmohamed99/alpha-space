import { DropdownMenu,DropdownMenuTrigger,DropdownMenuContent,DropdownMenuItem } from "./ui/dropdown-menu"

import {links, type Link} from "@/utils/links";
import { NavLink } from "react-router-dom";
import { Button } from "./ui/button";
const LinksMobile = () => {
  return (


    <DropdownMenu>

        <DropdownMenuTrigger asChild className="lg:hidden">
            <Button>
        
            </Button>


        </DropdownMenuTrigger>

         <DropdownMenuContent className="lg:hidden">
               {links.map(link=> {
                const {ref,label} = link as Link;
                return <NavLink
                to={ref}
                className={({isActive})=>`capitalize tracking-wide ${isActive ? "underline text-xl":""}`}>
                            {label}
                </NavLink>
            })


            }
        </DropdownMenuContent>

    </DropdownMenu>
  )
}

export default LinksMobile
