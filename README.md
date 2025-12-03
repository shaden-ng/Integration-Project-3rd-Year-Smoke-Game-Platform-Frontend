# game-platform-frontend

## setup-env-development

- download .env.development from discord #sources and place it in the root folder
- make sure to add this to .gitignore if it isn't automatically added.


## setup-keycloak
- go to **'localhost:8180'** and login using user **'admin'** and password **'admin'**
- create a new realm with realm name **'smoke'** and **leave enabled on.**
- select the realm **(smoke)** in the **Manage Realms** page
- next go to **Clients** page and **'Create client'**
- **Client ID and Name** should be **'smoke'** and **'Always display in UI' enabled**
- next **leave Client authentication off** and **authenticate flow** should only be **'standard flow' on** and **choose S256 for PKCE method**
- copy paste the following
- home url: http://localhost:5173/store
- Valid redirect URIs: 
  - http://localhost:5173/*
  - http://localhost:5173
- Valid post logout redirect URIs: 
  - http://localhost:5173/login
  - http://localhost:5173
- Web origins: http://localhost:5173

- go to **Realm settings** page and then to **login** tab enable **'user registration'**
- then go to **User profile** tab **'Create attribute'**
- attribute name, display name: **'points'**
- permission
  - **who can edit? 'admin'**
  - **who can view? 'user AND admin'**
- validations
  - **'add validator'** with option **'integer'** with minimum '0' maximum '1 000 000'

- go to **'Users'** page and then **'add user'**
- **'email verified'** enabled
- **username and firstname** should be **'test'**
- email should be  **'test@gmail.com'**
- last name should be **'user'** and points **'0'**
- go to **Credentials tab** **'add password'**
- set password to **'test'**

### And you should be set. Surf to localhost:1573