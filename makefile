git:
	git add .
	git commit -m "Content Change"
	git push origin main

npm:
	nvm install 20
	nvm use 20
	rm -rf node_modules package-lock.json
	npm install
	npm run build

zip:
	cd dist && zip -r ../nox-build.zip . && cd ..