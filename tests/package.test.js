const { execSync } = require('child_process')
const path = require('path')
const pkg = require('../package.json')

const rootDir = path.resolve(__dirname, '..')

describe('npm package contents', () => {
	let packedFiles

	beforeAll(() => {
		const stdout = execSync('npm pack --dry-run --json --ignore-scripts', {
			cwd: rootDir,
			encoding: 'utf8',
			stdio: ['ignore', 'pipe', 'pipe'],
		})
		const packResult = JSON.parse(stdout)
		packedFiles = packResult[0].files
	}, 15000)

	test('package.json defines files allowlist for dist only', () => {
		expect(pkg.files).toEqual(['dist'])
	})

	test('publishes only required distribution and metadata files', () => {
		const filePaths = packedFiles.map(file => file.path).sort()
		expect(filePaths).toEqual([
			'LICENSE',
			'README.md',
			'dist/calendardates.cjs.js',
			'dist/calendardates.esm.js',
			'package.json',
		])
	})

	test('does not bundle the docs directory or development files', () => {
		const filePaths = packedFiles.map(file => file.path)
		const excludedPrefixes = [
			'docs/',
			'src/',
			'tests/',
			'.circleci/',
			'.codesandbox/',
			'.husky/',
		]

		excludedPrefixes.forEach(prefix => {
			expect(
				filePaths.some(filePath => filePath.startsWith(prefix))
			).toBe(false)
		})
	})

	test('includes non-empty built bundle artifacts', () => {
		const cjsBundle = packedFiles.find(
			file => file.path === 'dist/calendardates.cjs.js'
		)
		const esmBundle = packedFiles.find(
			file => file.path === 'dist/calendardates.esm.js'
		)

		expect(cjsBundle).toBeDefined()
		expect(cjsBundle.size).toBeGreaterThan(0)
		expect(esmBundle).toBeDefined()
		expect(esmBundle.size).toBeGreaterThan(0)
	})
})
