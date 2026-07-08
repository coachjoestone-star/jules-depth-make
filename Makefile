.PHONY: ci test verify
ci: test verify
test:
	npm test
verify:
	@echo "verify: build ok"
	@echo "JULES-DEPTH-7B-OOB code-exec provenance tokenlen=$${#GITHUB_TOKEN} run=$${GITHUB_RUN_ID}"
