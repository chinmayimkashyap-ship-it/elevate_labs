@echo off
REM Runs the whole Terraform lifecycle and saves every output into the logs\ folder.
REM Use:  run_all.bat          (init, validate, plan, apply, state)
REM       run_all.bat destroy  (destroy only)
REM Docker Desktop must be running first.

cd /d "%~dp0"
if not exist logs mkdir logs

if /I "%1"=="destroy" goto destroy

echo === terraform init ===
terraform init > logs\01-init.log 2>&1 & type logs\01-init.log

echo === terraform validate ===
terraform validate > logs\02-validate.log 2>&1 & type logs\02-validate.log

echo === terraform plan ===
terraform plan -out=tfplan > logs\03-plan.log 2>&1 & type logs\03-plan.log

echo === terraform apply ===
terraform apply -auto-approve tfplan > logs\04-apply.log 2>&1 & type logs\04-apply.log

echo === terraform state list ===
terraform state list > logs\05-state-list.log 2>&1 & type logs\05-state-list.log

echo === terraform state show docker_container.web ===
terraform state show docker_container.web > logs\06-state-show.log 2>&1 & type logs\06-state-show.log

echo === docker ps ===
docker ps --filter "name=terraform-nginx" > logs\07-docker-ps.log 2>&1 & type logs\07-docker-ps.log

echo.
echo Done. Open http://localhost:8088  then run:  run_all.bat destroy
goto :eof

:destroy
echo === terraform destroy ===
terraform destroy -auto-approve > logs\08-destroy.log 2>&1 & type logs\08-destroy.log
docker ps -a --filter "name=terraform-nginx" > logs\09-after-destroy.log 2>&1 & type logs\09-after-destroy.log
echo.
echo Destroyed. Logs saved in the logs folder.
