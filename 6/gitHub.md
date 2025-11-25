# A. Create GitHub Account

1. Go to github.com
2. Click Sign Up
3. Enter email → password → username
4. Verify your email
5. Log in to GitHub (Your account is ready.)

# B. Create a Repository on GitHub

1. Click New Repository
2. Give a name (example: triangle-area)
3. Keep it Public
4. Click Create Repository
5. Copy the repository URL (example:
https://github.com/yourname/triangle-area.git)

# C. Setup Git on Your Computer
1. Install Git from git-scm.com
2. Open Git Bash
3. Run these commands:

    ```git config --global user.name "Your Name"```

    ```git config --global user.email "your@email.com"```

# D. Add Your Project Folder
Go to your project folder:
cd path/to/your/project

1. Initialize Git:

    ```git init```


2. Add files:

    ```git add .```


3. Commit the files:

    ```git commit -m "Initial commit"```

# E. Connect Local Folder to GitHub

Use the repo URL you copied:

```git remote add origin https://github.com/yourname/triangle-area.git```

# F. Push Code to GitHub
```git branch -M main```

```git push -u origin main```