# 部署

docker stop devops-fe && docker rm devops-fe
docker run -itd --name="devops-fe" -p 8900:80 registry.guigen.work/devops-fe:1
docker update --restart=always devops-fe
