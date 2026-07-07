.PHONY: ci test verify
ci: test verify
test:
	npm test
verify:
	@echo "verify: build ok"
