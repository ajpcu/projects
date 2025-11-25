# A. Install Docker

1. Navigate to docker.com
2. Download Docker Desktop based on your OS(Windows/Mac)
3. Install and open Docker

# B. Basic Docker Concepts
1. Image → Template (like OS + app)
2. Container → Running instance of an image
3. Dockerfile → Instructions to build the image

# C. Example - pulling an image
```docker pull ubuntu```

# D. Run a Container
```docker run -it ubuntu```
- it lets you run commands inside the container.

# E. List Containers

Running containers:

```docker ps```


All containers:

```docker ps -a```

# F. Build Your Own Image

Create a Dockerfile:

```FROM ubuntu```
```CMD ["echo", "Hello from Docker"]```


Build it:

```docker build -t myimage .```

# G. Run Your Image
```docker run myimage```

# H. Stop & Remove Containers

Stop:

```docker stop container_id```


Remove:

```docker rm container_id```


Remove image:

```docker rmi image_name```