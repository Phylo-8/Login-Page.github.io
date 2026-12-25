function signup()
{
    var username = document.getElementById("username").value;
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;
    var address = document.getElementById("address").value;
    var pass = document.getElementById("pass").value;
    var confirmpass = document.getElementById("confirm").value;

    var ans = document.getElementById("ans");

    if(username == "" || name == "" || email == "" || mobile == "" || address == "" || pass == "" || confirmpass == "")
    {
        ans.innerHTML = "Please fill all the blanks";
        ans.style.color = "red";
    }
    else if(email.match(/^[a-zA-Z0-9]+@gmail\.com$/) == null)
	{
		ans.innerHTML = "Enter a valid Gmail address";
		ans.style.color = "red";
	}
    else if(mobile.length != 10)
    {
        ans.innerHTML = "Mobile number must contain exactly 10 digits!!";
        ans.style.color = "red";
    }
    else
    {
        var check = 1;

        for(var i = 0; i < mobile.length; i++)
        {
            if(mobile[i] < "0" || mobile[i] > "9")
            {
                check = 0;
            }
        }

        if(check == 0)
        {
            ans.innerHTML = "Mobile Number must contain only digits!!";
            ans.style.color = "red";
        }
        else if(pass.length < 8)
        {
            ans.innerHTML = "Password must contain at least 8 characters";
            ans.style.color = "red";
        }
        else
        {
            var capital = 0;
            var small = 0;
            var number = 0;
            var special = 0;

            for(var i = 0; i < pass.length; i++)
            {
                if(pass[i] >= "A" && pass[i] <= "Z")
                {
                    capital = 1;
                }
                else if(pass[i] >= "a" && pass[i] <= "z")
                {
                    small = 1;
                }
                else if(pass[i] >= "0" && pass[i] <= "9")
                {
                    number = 1;
                }
                else
                {
                    special = 1;
                }
            }

            if(capital == 0 || small == 0 || number == 0 || special == 0)
            {
                ans.innerHTML = "Password must contain capital, small, number and special character!";
                ans.style.color = "red";
            }
            else if(pass != confirmpass)
            {
                ans.innerHTML = "Passwords do not match!!";
                ans.style.color = "red";
            }
            else
            {
                ans.innerHTML = "Account created successfully!!";
                ans.style.color = "green";
            }
        }
    }
}
