---
layout: page
title: Codeception Changelog
---

<div class="alert alert-warning">Download specific version at <a href="/builds">builds page</a></div>

# Changelog



### module-phalcon5 v2.1.0: v2.1.0

Released by [![](https://avatars.githubusercontent.com/u/1073784?v=4&s=16){:height="16" width="16"} niden](https://github.com/niden) on 2027/01/01 02:25:48 / [Repository](https://github.com/Codeception/module-phalcon5)   / [Releases](https://github.com/Codeception/module-phalcon5/releases)



- Added support for Codeception 6 [[#13](https://github.com/Codeception/module-phalcon5/issues/13)](https://github.com/Codeception/module-phalcon5/pull/13)
- Changed the minimum PHP version to 8.1. Projects with PHP 8.0 stay on 2.0.1
- Fixed the error `Property Phalcon\Http\Cookie::$restored does not exist` with Phalcon 5.14 and later [[#12](https://github.com/Codeception/module-phalcon5/issues/12)](https://github.com/Codeception/module-phalcon5/issues/12)
- Fixed the second test when the application keeps its database connection for all tests [[#11](https://github.com/Codeception/module-phalcon5/issues/11)](https://github.com/Codeception/module-phalcon5/issues/11)
- Fixed the second request of a test with PHPUnit 12 and later [[#13](https://github.com/Codeception/module-phalcon5/issues/13)](https://github.com/Codeception/module-phalcon5/pull/13)
- Fixed requests when the `request` service is a test double of an interface
- Fixed deprecations of PHP 8.4 and 8.5



### Codeception 6.0.0-RC3: 6.0.0-RC3

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/12/28 07:05:13 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



**Independent of PHPUnit:**

* PHPUnit is installed with Codeception as before, and its test cases, attributes, assertions and mocks work as before. Projects that use none of them may leave it out with `"replace": {"phpunit/phpunit": "*"}` in their `composer.json`. Cests, Cepts and features run without it, and so do reports and code coverage
* Unit tests need PHPUnit, and so do the assertions of modules, such as those of Asserts, PhpBrowser, REST and WebDriver. Codeception tells so when they miss it
* `Codeception\TestInterface` and `Codeception\Test\Interfaces\Descriptive` don't extend interfaces of PHPUnit any more, but `Codeception\Test\Test` still implements them, so that modules and extensions find what they expect
* New exceptions for modules and helpers that shouldn't depend on PHPUnit: `Codeception\Exception\Failure`, `Skipped` and `Incomplete`. If PHPUnit is installed, it recognizes them as its own
* The core uses 11 instead of 21 classes that PHPUnit marks as internal, and almost all of them in one place, so that a new version of PHPUnit is less likely to break it

**For formats and frameworks:**

* A test format that implements `Codeception\Test\Loader\ClaimsFiles` is asked for each file before the built-in ones, so that it can share names of files such as `*Test.php` with them. Other formats still come after the built-in ones
* A format whose tests extend `TestCaseWrapper` can run them again with a new test case, given to `renew()`, and tells with `isNextTo()` which names are those of other tests, so that `-g failed` doesn't run tests whose names only start the same
* PHPUnit 13.4.7 is accepted again, so that frameworks and tools which are bound to a version of PHPUnit can be installed next to Codeception

**Behaviour changes:**

* Tests that depend on each other in a circle are errors ([#5318](https://github.com/Codeception/Codeception/issues/5318))
* `ACest.php:show` in a group file and in `_output/failed` no longer selects `showAll` as well, if there is a test called `show`. Other beginnings of names work as before ([#6724](https://github.com/Codeception/Codeception/issues/6724))
* `behat/gherkin` is no longer installed with Codeception. Projects with `.feature` files need `composer require --dev behat/gherkin` ([#6971](https://github.com/Codeception/Codeception/issues/6971))
* `params: [.env, env]` prefers the variables of the environment with vlucas/phpdotenv as well, as it does with symfony/dotenv. For the values of the file, use `[env, .env]` ([#6923](https://github.com/Codeception/Codeception/issues/6923))
* `expectUserDeprecationMessage()` only counts deprecations after `setUp()` and `_before()`, as in PHPUnit
* Missing keys of examples and snapshots that differ throw `Codeception\Exception\Failure` instead of the exception of PHPUnit that it extends, which JUnit reports show as their `type`
* A Codeception that is started inside of a run of PHPUnit doesn't replace the configuration of this run
* `settings: memory_limit` has no value by default. Codeception still raises lower limits of PHP to 1024M, but it leaves higher ones alone, such as those of `php -d memory_limit=-1` or a bootstrap file
* The configuration of PHPUnit is built at the start again, and PHPUnit describes each of its tests for the events that nothing receives. This only uses what PHPUnit offers to everyone, but takes a few milliseconds of what RC2 had saved

**Fixed:**

* Processes that a test forks keep their exit code. They ended with 125 and "COMMAND DID NOT FINISH PROPERLY", so the test believed that they had failed
* Subscribers of the event `Test\Finished` of PHPUnit are notified, so that function mocks of `php-mock/php-mock-phpunit` end with their test
* `#[IgnoreDeprecations]` of PHPUnit works in test cases: these deprecations are neither reported nor thrown by `convert_deprecations_to_exceptions`
* `#[WithoutErrorHandler]` of PHPUnit works in test cases: warnings and notices don't become exceptions in these tests
* Static methods of test cases are tests again, as in Codeception 5 and PHPUnit. RC1 and RC2 left them out without a word

**Full Changelog**: https://github.com/Codeception/Codeception/compare/6.0.0-RC2...6.0.0-RC3


### Codeception 6.0.0-RC2: 6.0.0-RC2

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/12/26 22:08:17 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



**Faster and with less memory**, without a setting for it:

* Unit tests, Cests, Cepts and features need about a third less time around the code of the tests than in RC1, and so does printing steps
* Test cases of PHPUnit are created when they are run instead of when they are loaded, so they hold less memory, data sets less than half
* PHPUnit doesn't write out the title and data of each test for events that nothing receives
* Classes that a run doesn't need are not loaded, and events are only created if there are listeners
* The configuration of PHPUnit is built when something reads it, so runs without test cases of PHPUnit start faster
* Steps in page objects and step objects need about a fifth less time, as their calls are found without the whole backtrace
* Steps of Gherkin are only compared with definitions that start with the same words

**Behaviour changes:**

* A listener that adds a copy of a test case to a suite gets a test with a state of its own, instead of one that shares the test case and the injector
* Test cases that aren't run, such as those of other groups, are never created, so their destructors don't run either

**Fixed:**

* Modules that set `$requiredFields` after the constructor of `Module` has run can be enabled without settings, as in Codeception 5
* `getPhpCode()` of steps respects the given length for the whole code instead of only for the arguments, as in Codeception 5
* `getLength()` and `width()` of a console message without an output don't count the tags of styles, as in Codeception 5




### Codeception 6.0.0-RC1: 6.0.0-RC1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/12/25 03:58:33 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



The core has been rewritten from scratch. Projects, modules and extensions of Codeception 5 work as they are, except for:

**How to upgrade:**

1. Stay on Codeception 5.4 and update everything else first: PHP 8.4, PHPUnit 12.5 and Symfony 7.4. Version 5.4 supports all of them, so what fails now has nothing to do with version 6. Most changes in tests come from PHPUnit: version 12 has no `withConsecutive()`, `getMockForAbstractClass()` and `setMethods()` any more, and ignores annotations such as `@before`, `@after` and `@requires` without a word. Use the attributes instead
2. Then require Codeception 6. The first run builds the classes of the actors again
3. Look through this list if you have extensions or reporters of your own, code coverage, shards, test cases that extend `PHPUnit\Framework\TestCase` with `#[BeforeClass]`, or scripts that read `_output/failed` or names of tests

**Requirements:**

* PHP 8.4 or later
* PHPUnit 12.5 or 13.5 and later
* Symfony components 7.4 or 8.1 and later. The module for Lumen doesn't support them
* Modules whose releases only accept Codeception 5 need an alias in `composer.json` of the project: `"codeception/codeception": "6.0.0-RC1 as 5.4.0"`. Raise the version with each release
* Packages that extend the core itself need a release for version 6, among them wp-browser, Magento's MFTF and Spryker's Testify

**Behaviour changes: choosing and running tests**

* `codecept run Unit,Typo` fails when one of the suites doesn't exist, instead of running the others
* A class named `*Test` that has tests, but doesn't extend a test case, stops the run with an explanation
* Attributes of PHPUnit, such as `#[DataProvider]`, `#[Group]`, `#[TestWith]`, `#[DependsOnClass]` and `#[BackupGlobals]`, and the annotation `@test` work with PHPUnit 13 as well, so more tests may run. Those for its runner don't, such as `#[RunInSeparateProcess]`, `#[Repeat]`, `#[Retry]`, `#[IgnoreDeprecations]` and `#[WithoutErrorHandler]`
* A unit test that takes arguments is an error if its data provider returns nothing. Data providers can be overridden in subclasses, and an exception in one tells which it was
* Public static methods of a Cest are no tests, so that they can be data providers
* A test case that depends on a test which doesn't exist is an error instead of skipped, and all data sets of a test have to pass for the ones that depend on it
* Tests stay in the same shard as the tests of their suite they depend on, and shuffled tests have another order for a given seed: update all machines of a build at once
* `setUpBeforeClass()` and `tearDownAfterClass()` run around their class instead of around the suite. Methods with `#[BeforeClass]` and `#[AfterClass]` have to be static
* Suites without tests don't call `_beforeSuite` and `_afterSuite`, nor send `suite.before` and `suite.after`. If `_beforeSuite` of a module fails, `_afterSuite` is called nonetheless
* Failures of `_failed` and `_after` of a Cest are reported in addition to the one of the test
* A module that skips a test in `_before` no longer causes an error, and an exception in `_after` of a module is an error of that test instead of the end of the run
* An interrupted run fails, even if the test caught the exception. Fatal errors exit with 125
* Snapshots are decoded to arrays instead of objects, and `--debug` doesn't update them when nobody can confirm it, such as in CI
* Features are read the way Cucumber and Behat 4 do it: `Rule:` works, and a step may have both a text and a table. Lines below the title of a scenario are its description instead of a part of its name, `\n` in a cell of a table is a line break, and unknown languages and spaces in tags are errors. `getTags()` of a node from the parser keeps the `@`
* `:num` in steps of Gherkin keeps the minus sign. A step that several contexts define is taken from the ones of tags first, then of roles
* Steps of Gherkin accept more than two alternatives, such as `click/tap/press`, and endings of two letters in brackets, such as `tax(es)`
* Tags of `Examples` tables add their scenarios to groups and choose contexts, and the `path` of contexts includes classes at any depth
* `@group a b` adds a test to two groups, and `-g a,b`, `-x a,b` and `--skip a,b` are lists
* An exception at the top level of a test file ends the run
* `run` creates the class of an actor that is missing

**Behaviour changes: configuration, reports and commands**

* The file that a suite extends wins over `codeception.yml` and the `.dist.yml` file of the suite. The one that `codeception.yml` extends wins over `codeception.dist.yml` and the default settings
* A suite that is configured in `codeception.yml` as well as in its own file uses both, and its own file wins
* `--override` applies to included projects, too
* Placeholders of params are replaced in values, not in the text of the file: `[%list%]` is one entry, and `80%n%` is a text
* Patterns of `include` don't expand `{a,b}`, and have to find a project
* A params file in PHP is read once per run
* `settings: backup_globals: true` has an effect, and it's off by default
* `x_*: groups/part_*.txt` calls the group of `part_a.txt` `x_a.txt` as well as `x_part_a.txt`
* Without `coverage: include:`, everything except for `vendor` and the tests is covered, and `exclude` has an effect in this case as well. Patterns that match no file cause a warning and empty reports instead of covering everything that is loaded
* Coverage leaves out `src/A.php` for the pattern `src/*/*.php`, knows no wildcard except for `*`, and covers hidden files. `#[CoversClass]` with a class that doesn't exist causes a warning, and `strict_covers_annotation` has an effect, except for medium and large tests
* The static analysis of covered files is cached in the directory for temporary files
* Data of c3 is removed before each suite, so parallel runs need a server each
* Remote code coverage (`remote: true`) needs PHPUnit 12.5 until c3 supports php-code-coverage 14
* Test cases in JUnit reports have the attribute `classname`, like those of PHPUnit. Jenkins and GitLab identify tests by it, so their history starts anew once
* The HTML report shows all reports that modules attach to a test, as links to files or as text, not only `html` and `png`
* JUnit reports leave out suites without tests, and contain each failure of a test with conditional assertions
* Full names of tests contain the data set, such as `ACest.php:test[#0](https://github.com/Codeception/Codeception/issues/0)` or `ATest.php:test@name`: in the output, in `_output/failed` and from `Descriptor::getTestFullName()`
* Underscores in names of tests are printed as spaces
* `✔` and `✖` are printed on Windows as well, unless `--no-ansi` is given
* Failed assertions of unit tests are counted, too
* `config:validate` and `gherkin:steps` print another format, and `run` no longer prints the groups. A missing configuration exits with 1
* `bootstrap` and `init` install modules only if they can ask, and suites of `bootstrap` have conditional assertions
* `codecept run packages/a/tests` uses the extensions and the output directory of the project it's started in
* `codecept clean` also empties `_generated`
* `generate:scenarios` shows expressions as they are written, and each scenario of a feature on its own instead of the whole file for each of them
* The extension RunProcess tells when a process has terminated with an error. Its processes and those of RunBefore don't get the variable `SYMFONY_DOTENV_VARS`, so that Symfony applications respect the values of `params`
* The width of the output is fixed
* `codecept dry-run` stops at an action that returns an intersection type with a final or readonly class. It leaves out the code of `$I->execute()`
* `_completion --use-vendor-bin` has no effect

**Behaviour changes: modules and extensions**

* `_inject()` is called on modules without `DependsOnModule` as well
* `_inject()` and `_before()` of `Codeception\Test\Unit` run before `setUp()`, no matter where it calls `parent::setUp()`
* Once a test has passed and has been reported, its objects are freed. Listeners of `suite.after` still get all tests, but a new instance of a test case, and names of classes instead of objects from `getArguments()` of steps. Destructors run after each test
* Helpers are looked up by their namespace, not by the last part of it
* `Codeception\Subscriber\Console` can't be extended by reporters. Extend `Codeception\Extension` and implement `ConsolePrinter`, like `DotReporter`
* A helper can't be enabled next to a module of the same name, such as `\Db` and `Db`
* Helpers are named without a leading backslash, e.g. by `getModules()`
* `_reconfigure()` of extensions isn't called at the start
* `$I->execute()` is a step with events, and steps of `dontSee*` and `assert*` are a `Step\Assertion`
* Listeners and `_failed` get the original exception of a conditional assertion instead of `ConditionalAssertionFailed`
* Listeners of `result.print.after` are called after the summary
* Listeners get a step of a feature itself, instead of an empty comment whose `getMetaStep()` returns it
* The extensions in `Codeception\Extension` have other methods and parameters, which concerns their subclasses
* `Metadata::getParam()` returns a list for each name, in lower case
* `Suite::getBaseName()` doesn't contain the namespace
* `_initialize()` of an extension in `codeception.yml` is called once instead of once more for each suite
* `Step::getName()` returns the name of the class, such as `Action`, instead of `Step`
* `Example` is an `ArrayObject`, so `json_encode()` returns its data. `Codeception\Util\Maybe` is an `IteratorAggregate`, without `current()` and `next()`
* `Codeception\Codecept`, `Codeception\Test\Descriptor` and `Codeception\Attribute\Incomplete` are final
* Parameters of many public methods have other names, which concerns named arguments
* Methods that override those of the core have to be compatible with stricter types: `skip()` and `incomplete()` of `Scenario` return `never`, `getScenario()` of `Codeception\Test\Unit` never returns null, `create()` of `ModuleContainer` returns a `Module`, and `retry*` actions have the return type of the action
* A command of a project that is called `run:Unit` is what `codecept run Unit` executes with symfony/console 8.2. `codecept run -- Unit` runs the suite

**Removed:**

* Running tests with `new Codeception\Codecept($options)`, only its constant `VERSION` is left
* The subscribers in `Codeception\Subscriber` and generators in `Codeception\Lib\Generator` that were internal to the core
* `getResultAggregator()` of tests: listen to the events of tests, or call `SuiteEvent::getResult()` after the suite
* `addTest()`, `addSuccessful()`, `addWarning()`, `addToAssertionCount()`, `getLastFailure()`, `popLastFailure()` and `wasSuccessfulAndNoTestIsRiskyOrSkippedOrIncomplete()` of `ResultAggregator`
* The internal event `suite.start`
* `Scenario::getMetaStep()` and `Scenario::setMetaStep()`, `Configuration::baseDir()`, `Configuration::loadBootstrap()`, `Suite::run()`, `Suite::addTest()`, `fetchDependencies()` of tests, except for `TestCaseWrapper`, `Step::saveTrace()`, `Codecept::versionString()`, `Metadata::setParamsFromAnnotations()` and `Metadata::setParamsFromAttributes()`
* The option `animate_slides` of the extension Recorder and the template `init Dependencies`
* The settings `be_strict_about_changes_to_global_state`, `disallow_test_output` and `lint`, which had no effect
* Methods and properties that were hardly of use outside of the core: `Module::$storage`, `Extension::$globalConfig`, `Step::$executed`, `Meta::setPrefix()`, `Meta::setTraceInfo()`, `Configuration::applyOverrides()`, `Annotation::raw()`, `Annotation::attribute()`, `Descriptor::getTestDataSetIndex()`, and some of `Output`, `Message` and `HtmlReporter`
* Classes that only the core used, such as the traits in `Codeception\Test\Feature`, the interfaces `Codeception\Test\Interfaces\Dependent`, `Plain` and `StrictCoverage`, `Codeception\Test\Filter`, `Codeception\Reporter\JUnitReporter` and `PhpUnitReporter`, `Codeception\Step\Skip` and `Incomplete`, `Codeception\Exception\RemoteException`, `Codeception\Lib\PauseShell`, `Codeception\Lib\Console\MessageFactory`, `Codeception\Util\StackTraceFilter` and `Codeception\Coverage\SuiteSubscriber`
* `Suite::reportUselessTests()`, `collectCodeCoverage()`, `reorderDependencies()` and `initPHPUnitConfiguration()`, `realRun()` and `setEventDispatcher()` of tests, `Cest::executeHook()` and `invoke()`, `Metadata::setBeforeClassMethods()` and similar ones, `Lib\Parser::prepareToRun()`, `ModuleContainer::throwMissingModuleExceptionWithSuggestion()`, protected members of the commands such as `Run::runSuites()`, the constants `STATUS_*` of tests except for `OK`, `FAIL` and `ERROR`, the traits `StaticEventsTrait`, `ActorTrait` and `TemplateHelpersTrait`, and the fourth parameter of `Codeception\Util\Template`
* The property `isTry` of steps, which custom step decorators used to set
* The requirements `symfony/finder` and `symfony/css-selector`: add them to the project if it uses them



### module-symfony 3.12.0: 3.12.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/12/25 03:53:36 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Fix route parameters no longer being compared as strings by **[cs278](https://github.com/cs278)** in https://github.com/Codeception/module-symfony/pull/249
* Support Symfony 8.2 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-symfony/pull/253


**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.11.0...3.12.0


### module-laravel 3.3.0: 3.3.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/12/25 03:44:49 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



This release can be installed with Codeception 6, in addition to version 5.

## What's Changed
* Allow Codeception 6 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-laravel/pull/61
* Test each version of Laravel with the Symfony version it supports by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-laravel/pull/62


**Full Changelog**: https://github.com/Codeception/module-laravel/compare/3.2.2...3.3.0


### module-webdriver 4.1.0: 4.1.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/12/25 03:44:44 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



This release can be installed with Codeception 6, in addition to version 5.

## What's Changed
* `waitForText`: Add missing `@param` ([#149](https://github.com/Codeception/module-webdriver/issues/149)) by **[rhuijts](https://github.com/rhuijts)** in https://github.com/Codeception/module-webdriver/pull/150
* Allow Codeception 6 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-webdriver/pull/152

## New Contributors
* **[rhuijts](https://github.com/rhuijts)** made their first contribution in https://github.com/Codeception/module-webdriver/pull/150

**Full Changelog**: https://github.com/Codeception/module-webdriver/compare/4.0.5...4.1.0


### module-doctrine 3.4.0: 3.4.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/12/25 03:44:39 / [Repository](https://github.com/Codeception/module-doctrine)   / [Releases](https://github.com/Codeception/module-doctrine/releases)



This release can be installed with Codeception 6, in addition to version 5.

## What's Changed
* Allow Codeception 6 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-doctrine/pull/52
* Fix the errors that PHPStan reports in tests by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-doctrine/pull/53


**Full Changelog**: https://github.com/Codeception/module-doctrine/compare/3.3.1...3.4.0


### module-rest 3.5.0: 3.5.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/12/25 03:44:33 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



This release can be installed with Codeception 6, in addition to version 5.

It also fixes XPath expressions such as `//name[text() = '']`, which no longer found `null` and empty strings with PHP 8.2.37, 8.4.29 and later.

## What's Changed
* Allow Codeception 6 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-rest/pull/125
* Find null and empty strings by XPath with current PHP versions by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-rest/pull/126


**Full Changelog**: https://github.com/Codeception/module-rest/compare/3.4.4...3.5.0


### lib-innerbrowser 4.2.0: 4.2.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/12/25 03:44:28 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



This release can be installed with Codeception 6, in addition to version 5.

## What's Changed
* Allow Codeception 6 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/lib-innerbrowser/pull/88


**Full Changelog**: https://github.com/Codeception/lib-innerbrowser/compare/4.1.1...4.2.0


### Codeception 5.4.0: 5.4.0

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2026/12/12 08:24:53 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed

**Behaviour changes:**

* `--override` values now take precedence over suite and environment config ([#6985](https://github.com/Codeception/Codeception/issues/6985))
* A single `#[Examples]` attribute with non-array arguments now describes one example instead of one example per argument ([#6976](https://github.com/Codeception/Codeception/issues/6976))
* Backslashes in step arguments are no longer doubled in output; `Step::clean()` is deprecated ([#6983](https://github.com/Codeception/Codeception/issues/6983))
* `self-update` downloads from GitHub releases and stays within the current major version; `SelfUpdate::PHAR_URL` was removed ([#6970](https://github.com/Codeception/Codeception/issues/6970))
* `--version` output now spans multiple lines and lists installed modules ([#6981](https://github.com/Codeception/Codeception/issues/6981))
* The HTML report lists errored tests in a separate "Errors" tab instead of "Failed" ([#6989](https://github.com/Codeception/Codeception/issues/6989))
* Cests marked `#[CoversNothing]` no longer contribute to code coverage ([#6968](https://github.com/Codeception/Codeception/issues/6968))

**Changes:**

* Bump Debian version in Dockerfile (bullseye -> trixie) in [#6959](https://github.com/Codeception/Codeception/issues/6959)
* Update contributor docs and Docker test setup in [#6962](https://github.com/Codeception/Codeception/issues/6962)
* Build codecept.phar with Box and attach it to GitHub releases in [#6960](https://github.com/Codeception/Codeception/issues/6960)
* Fix `#[CoversNothing]` coverage with PHPUnit 12 in [#6968](https://github.com/Codeception/Codeception/issues/6968)
* Build and push the Docker images with GitHub Actions by in [#6961](https://github.com/Codeception/Codeception/issues/6961)
* Fix dead "See Source" links in ext/README.md by **[farisbasha](https://github.com/farisbasha)** in [#6969](https://github.com/Codeception/Codeception/issues/6969)
* Remove leftover debug output of --override values in config:validate in [#6964](https://github.com/Codeception/Codeception/issues/6964)
* Respect coverage settings with php-code-coverage 14 in [#6966](https://github.com/Codeception/Codeception/issues/6966)
* Fix generate:test producing invalid code for suites without an actor in [#6967](https://github.com/Codeception/Codeception/issues/6967)
* Warn in config:validate when no suites are defined in [#6965](https://github.com/Codeception/Codeception/issues/6965)
* Allow PHP constants in YAML configuration files in [#6963](https://github.com/Codeception/Codeception/issues/6963)
* Self-update from GitHub releases in [#6970](https://github.com/Codeception/Codeception/issues/6970)
* Add `#[ExampleRow]` attribute to describe a single example in [#6975](https://github.com/Codeception/Codeception/issues/6975)
* Allow a single `#[Examples]` attribute to describe one example in [#6976](https://github.com/Codeception/Codeception/issues/6976)
* Update Configuration.php: Adding path to missing config file error message by **[ThomasLandauer](https://github.com/ThomasLandauer)** in [#6939](https://github.com/Codeception/Codeception/issues/6939)
* Build Docker images for all supported PHP versions in [#6978](https://github.com/Codeception/Codeception/issues/6978)
* Make the PHP version of the Docker test setup configurable in [#6979](https://github.com/Codeception/Codeception/issues/6979)
* Fix PHP 8.6 deprecation warning in [#6974](https://github.com/Codeception/Codeception/issues/6974)
* Fix typos and outdated information in documentation in [#6977](https://github.com/Codeception/Codeception/issues/6977)
* Remove outdated files in [#6988](https://github.com/Codeception/Codeception/issues/6988)
* Fix TypeError for repeated `#[Depends]` attributes in unit tests in [#6980](https://github.com/Codeception/Codeception/issues/6980)
* Fix "Array to string conversion" for array groups in included apps in [#6982](https://github.com/Codeception/Codeception/issues/6982)
* Fix class detection for readonly anonymous classes in [#6987](https://github.com/Codeception/Codeception/issues/6987)
* List installed modules in --version output in [#6981](https://github.com/Codeception/Codeception/issues/6981)
* Let --override take precedence over suite and environment config in [#6985](https://github.com/Codeception/Codeception/issues/6985)
* Ignore deleted tests in failed group in [#6984](https://github.com/Codeception/Codeception/issues/6984)
* Do not double backslashes in step arguments in [#6983](https://github.com/Codeception/Codeception/issues/6983)
* Publish Docker images for arm64 in [#6986](https://github.com/Codeception/Codeception/issues/6986)
* Show errored tests separately in the HTML report in [#6989](https://github.com/Codeception/Codeception/issues/6989)
* Test each supported PHPUnit major version in CI in [#6990](https://github.com/Codeception/Codeception/issues/6990)

## New Contributors
* **[farisbasha](https://github.com/farisbasha)** made their first contribution in https://github.com/Codeception/Codeception/pull/6969

**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.3.7...5.4.0


### module-amqp 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2026/11/21 12:36:33 / [Repository](https://github.com/Codeception/module-amqp)   / [Releases](https://github.com/Codeception/module-amqp/releases)



## What's Changed
* Test against PHP 8.5 + drop support for PHP < 8.2 in https://github.com/Codeception/module-amqp/pull/24
* Fix BC break if reconnect config parameter is not defined in https://github.com/Codeception/module-amqp/pull/26
* Test against PHP 8.6 in https://github.com/Codeception/module-amqp/pull/28


**Full Changelog**: https://github.com/Codeception/module-amqp/compare/3.0.1...3.0.2


### module-ftp 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2026/11/20 16:36:05 / [Repository](https://github.com/Codeception/module-ftp)   / [Releases](https://github.com/Codeception/module-ftp/releases)



## What's Changed
* update links by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-ftp/pull/10
* Add support for phpseclib v3 and v4 in https://github.com/Codeception/module-ftp/pull/12
* Bugfix: ftp_mdtm() returns -1 on error in https://github.com/Codeception/module-ftp/pull/14
* Drop support for PHP 8.0 + 8.1 and test against latest PHP versions in https://github.com/Codeception/module-ftp/pull/13

**Full Changelog**: https://github.com/Codeception/module-ftp/compare/3.0.0...3.1.0


### module-sequence 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2026/11/20 16:32:46 / [Repository](https://github.com/Codeception/module-sequence)   / [Releases](https://github.com/Codeception/module-sequence/releases)



## What's Changed
* Fix PHP 8.4 deprecation warning by **[djadobe16](https://github.com/djadobe16)** in https://github.com/Codeception/module-sequence/pull/9

## New Contributors
* **[djadobe16](https://github.com/djadobe16)** made their first contribution in https://github.com/Codeception/module-sequence/pull/9

**Full Changelog**: https://github.com/Codeception/module-sequence/compare/3.0.0...3.0.1


### lib-asserts 3.2.1: 3.2.1

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2026/11/16 14:23:36 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



## [3.2.1](https://github.com/Codeception/lib-asserts/compare/3.2.0...3.2.1) (2026-11-16)


### Bug Fixes

* use fully qualified ArrayAccess in PHPDoc ([[#21](https://github.com/Codeception/lib-asserts/issues/21)](https://github.com/Codeception/lib-asserts/issues/21)) ([fe78fb4](https://github.com/Codeception/lib-asserts/commit/fe78fb4b7999680aac1cbf888d449dfef845f52d)), closes [[#10](https://github.com/Codeception/lib-asserts/issues/10)](https://github.com/Codeception/lib-asserts/issues/10) [[#11](https://github.com/Codeception/lib-asserts/issues/11)](https://github.com/Codeception/lib-asserts/issues/11) [[#15](https://github.com/Codeception/lib-asserts/issues/15)](https://github.com/Codeception/lib-asserts/issues/15)



### module-doctrine 3.3.1: 3.3.1

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2026/11/02 13:25:09 / [Repository](https://github.com/Codeception/module-doctrine)   / [Releases](https://github.com/Codeception/module-doctrine/releases)



## What's Changed
* Fix compatibility with doctrine/collections v3 and bump phpstan to v2 in https://github.com/Codeception/module-doctrine/pull/51
* Test against doctrine/data-fixtures v2 in https://github.com/Codeception/module-doctrine/pull/42
* Mention the new `SortDirection` enum in the documentation by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-doctrine/pull/50

**Full Changelog**: https://github.com/Codeception/module-doctrine/compare/3.3.0...3.3.1


### module-laravel 3.2.2: 3.2.2

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/10/26 14:15:01 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



## What's Changed
* Add laravel v12 to CI by **[asanikovich](https://github.com/asanikovich)** in https://github.com/Codeception/module-laravel/pull/57
* Fix: fully-qualify \Closure in docblock type hints for correct reflection-copy resolution by **[bolivir](https://github.com/bolivir)** in https://github.com/Codeception/module-laravel/pull/59

## New Contributors
* **[bolivir](https://github.com/bolivir)** made their first contribution in https://github.com/Codeception/module-laravel/pull/59

**Full Changelog**: https://github.com/Codeception/module-laravel/compare/3.2.1...3.2.2


### Codeception 5.3.7: 5.3.7

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2026/10/03 18:41:08 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* Fix compatibility with phpunit 13.4 in https://github.com/Codeception/Codeception/pull/6953

**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.3.6...5.3.7


### Codeception 5.3.6: 5.3.6

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/09/25 12:37:55 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* Prevent serialization of non-backed enums by **[innerfly](https://github.com/innerfly)** in https://github.com/Codeception/Codeception/pull/6796
* Fix cs by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6930
* Fix typo in Debug::debug() docblock by **[rhuijts](https://github.com/rhuijts)** in https://github.com/Codeception/Codeception/pull/6934
* Update Configuration.php: Minor rewording of error message by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/Codeception/pull/6936
* Improve handling of coverage exclude option on PHPUnit 11+ by **[marcovtwout](https://github.com/marcovtwout)** in https://github.com/Codeception/Codeception/pull/6937
* Add support for phpunit/php-code-coverage 14.0 by **[michalbundyra](https://github.com/michalbundyra)** in https://github.com/Codeception/Codeception/pull/6938
* catch general Throwable for before test execution code by **[applyACS](https://github.com/applyACS)** in https://github.com/Codeception/Codeception/pull/6929
* Support for Variadic parameters by **[mvvelde](https://github.com/mvvelde)** in https://github.com/Codeception/Codeception/pull/6932
* Fix compatibility with sebastian/diff v8.3.0 + v9.0.0 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6941
* Migrate internal tests to the canonical v5 Support layout by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6943
* Fix `ArgumentCountError` in ReportPrinter when test names contain `%` characters by **[Fahl-Design](https://github.com/Fahl-Design)** in https://github.com/Codeception/Codeception/pull/6927
* Minor: More details about `codecept run -g failed` by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/Codeception/pull/6926
* Bump actions/checkout and actions/cache by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6948
* fix(ci): relax expected shell output in LocalCept by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6950

## New Contributors
* **[innerfly](https://github.com/innerfly)** made their first contribution in https://github.com/Codeception/Codeception/pull/6796
* **[rhuijts](https://github.com/rhuijts)** made their first contribution in https://github.com/Codeception/Codeception/pull/6934
* **[michalbundyra](https://github.com/michalbundyra)** made their first contribution in https://github.com/Codeception/Codeception/pull/6938
* **[applyACS](https://github.com/applyACS)** made their first contribution in https://github.com/Codeception/Codeception/pull/6929
* **[mvvelde](https://github.com/mvvelde)** made their first contribution in https://github.com/Codeception/Codeception/pull/6932

**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.3.5...5.3.6


### module-symfony 3.11.0: 3.11.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/09/04 08:45:11 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed

> **20 new methods.** No breaking changes, no new configuration options, no new traits.
> PHP `^8.2` · Symfony `5.4` · `6.4` · `7.4` · `8.1`

## 🗄️ Doctrine

| Method | |
| --- | --- |
| `grabEntityManager()` | The EntityManager on the Actor, honouring `em_service`. |
| `resetDoctrineManager()` | Reopens an EntityManager closed by a failed `flush()`. Clears it if still open. |
| `seeDoctrineSchemaIsValid()` | In-process `doctrine:schema:validate`. |
| `seeNumQueriesIsLessThan()` | N+1 guard. |
| `dontSeeDuplicateQueries()` | N+1 guard. |

```php
$I->amOnPage('/register');
$I->resetDoctrineManager();
$I->seeNumRecords(1, User::class);
```

## 🧩 Services

| Method | |
| --- | --- |
| `grabContainer()` | The **test** container — private services included. |
| `mockService()` / `unmockService()` | Swap a service for a double. Survives kernel reboots. |

```php
$I->mockService('http_client', new MockHttpClient($responses));
```

## 🔐 Security

| Method | |
| --- | --- |
| `seeUserIsGranted()` / `dontSeeUserIsGranted()` | Runs the app's voters — **with a subject**. |

```php
$I->seeUserIsGranted('EDIT', $post);
```

## 📨 Messenger

> [!NOTE]
> Requires `symfony/messenger >= 6.3`.

| Method | |
| --- | --- |
| `grabMessengerTransport()` | The in-memory transport itself. |
| `seeMessengerTransportContains()` | A message class is queued. |
| `seeMessengerQueueCount()` | Pending count — sent minus acknowledged or rejected. |
| `consumeMessengerMessages()` | Handles queued envelopes in-process. |

```php
$I->seeMessengerQueueCount(1, 'async');
$I->consumeMessengerMessages('async');
```

## 🖥️ Console

> [!NOTE]
> Requires Symfony `8.1`. `runSymfonyConsoleCommand()` is unchanged and remains the path for earlier versions.

| Method | |
| --- | --- |
| `runCommand()` | Returns an `ExecutionResult`: status code, stdout and stderr separately. |
| `assertCommandIsSuccessful()` | |
| `assertCommandFailed()` | |
| `assertCommandIsInvalid()` | |
| `assertCommandResultEquals()` | |

```php
$result = $I->runCommand('app:import', ['--dry-run' => true]);
$I->assertCommandIsSuccessful($result);
```

## 🔔 Session

| Method | |
| --- | --- |
| `assertSessionHasFlashMessage()` | Non-destructive — reads the flash bag with `peek()`. |

```php
$I->assertSessionHasFlashMessage('success', 'Your changes were saved.');
```

---

## 🛠️ Also

- `_getEntityManager()` reopens a closed manager, so one failed write no longer cascades through the test.
- Clearer failure when the `em_service` service is missing or is the wrong type.
- Internal-domain lookup is now `O(N)` instead of `O(N²)`.

<sub>[#246](https://github.com/Codeception/module-symfony/issues/246) · [#247](https://github.com/Codeception/module-symfony/issues/247) · [#248](https://github.com/Codeception/module-symfony/issues/248) — **[Full changelog](https://github.com/Codeception/module-symfony/compare/3.10.1...3.11.0)**</sub>



### module-phpbrowser 4.1.0: 4.1.0

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2026/07/27 06:12:28 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)



# [4.1.0](https://github.com/Codeception/module-phpbrowser/compare/4.0.0...4.1.0) (2026-07-27)


### Features

* add support for Guzzle 8 ([23dba2f](https://github.com/Codeception/module-phpbrowser/commit/23dba2f6e159dfca681b2c5a4186f1d77f316d5a))



### lib-web 2.1.1: 2.1.1

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2026/07/22 06:35:20 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)



## What's Changed
* chore(deps): allow installation of guzzlehttp/psr7:3 by **[GrahamCampbell](https://github.com/GrahamCampbell)** in https://github.com/Codeception/lib-web/pull/24

## New Contributors
* **[GrahamCampbell](https://github.com/GrahamCampbell)** made their first contribution in https://github.com/Codeception/lib-web/pull/24

**Full Changelog**: https://github.com/Codeception/lib-web/compare/2.1.0...2.1.1


### module-symfony 3.10.1: 3.10.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/07/10 20:20:54 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



### What's Changed
* Restore doctrine.connections after kernel shutdown by **[d-mitrofanov-v](https://github.com/d-mitrofanov-v)** in https://github.com/Codeception/module-symfony/pull/244


**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.10.0...3.10.1


### module-symfony 3.10.0: 3.10.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/06/27 01:10:38 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



Minor release featuring two new assertion trait groups, Symfony 8.1 test support, plus DX, performance, and bug fixes. 

## 🚀 New Features

### Messenger Assertions
Introduced `MessengerAssertionsTrait` for testing dispatched messages ([[#241](https://github.com/Codeception/module-symfony/issues/241)]):
* `seeMessageDispatched()`
* `dontSeeMessageDispatched()`
* `seeDispatchedMessageCount()`
* `grabDispatchedMessageClasses()`

### Symfony-Inherited Assertions
Ported directly from Symfony's own test helpers ([[#240](https://github.com/Codeception/module-symfony/issues/240)]):

* **Browser:** `assertBrowserHistoryIsOnFirstPage()`, `assertBrowserHistoryIsNotOnFirstPage()`, `assertBrowserHistoryIsOnLastPage()`, `assertBrowserHistoryIsNotOnLastPage()`
* **DomCrawler:** `assertSelectorCount()`, `assertAnySelectorTextContains()`, `assertAnySelectorTextSame()`, `assertAnySelectorTextNotContains()`
* **Mailer:** `getMailerEvents()`, `getMailerMessages()`, `getMailerMessage()`
* **Mime:** `assertEmailAddressNotContains()`, `assertEmailSubjectContains()`, `assertEmailSubjectNotContains()`

## 🔄 Changed

### Mail/Mime Assertions Refactor
Assertions now operate on `RawMessage` instead of `Email` to support any sent message type ([[#232](https://github.com/Codeception/module-symfony/issues/232)]):
* `grabLastSentEmail()` return type widened from `?Email` to `?RawMessage`.
* `assertEmailAddressContains()`, `assertEmailHasHeader()`, `assertEmailNotHasHeader()`, `assertEmailHeaderSame()`, and `assertEmailHeaderNotSame()` now accept `?Message` instead of `?Email`.

> ⚠️ **Important Runtime Note:**
> The object returned by `grabLastSentEmail()` remains an `Email` instance at runtime, but its declared type is now the wider `RawMessage`. If your tests rely on `Email`-specific methods (like `->getTo()` or `->getSubject()`), you must explicitly narrow the type using `instanceof Email` or a type cast. Alternatively, migrate to the new `assertEmailSubjectContains()` or header assertions where possible.

### Quality of Life & Performance
* Improved DX, type safety, and performance across all assertion traits by adding/tightening type hints and reducing redundant operations in hot paths. ([[#235](https://github.com/Codeception/module-symfony/issues/235)], [[#234](https://github.com/Codeception/module-symfony/issues/234)])

## 🐛 Fixed

* **Doctrine:** Fixed missing security context in Doctrine entity listeners after a kernel reboot. ([[#236](https://github.com/Codeception/module-symfony/issues/236)])
* **Profiler:** Fixed profiler service deprecation by switching to the non-deprecated internal service ID. ([[#237](https://github.com/Codeception/module-symfony/issues/237)])

## 🛠️ Maintenance

* Added **Symfony 8.1** to the test matrix and included `symfony/messenger` as an unchanged dev dependency. ([[#243](https://github.com/Codeception/module-symfony/issues/243)])
* Applied the 7.4 `reset-formats` patch using GNU patch (fuzz) and pinned `codeception/module-rest` to `^3.4` in the functional suite. ([[#242](https://github.com/Codeception/module-symfony/issues/242)])

## 🤝 New Contributors
* **@krrico** made their first contribution in https://github.com/Codeception/module-symfony/pull/232

**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.9.1...3.10.0


### lib-innerbrowser 4.1.1: 4.1.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/06/26 22:08:38 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



## What's Changed
* Fix moveBack() history pointer + add symmetric moveForward() by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/lib-innerbrowser/pull/87


**Full Changelog**: https://github.com/Codeception/lib-innerbrowser/compare/4.1.0...4.1.1


### module-symfony 3.9.2: 3.9.2

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/06/23 05:24:22 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Restore InnerBrowser navigation state for Codeception runs by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/pull/238


**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.9.1...3.9.2


### module-symfony 3.9.1: 3.9.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/04/14 20:34:41 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



### What's Changed
* fix inconsistencies across assertion traits and tests  in https://github.com/Codeception/module-symfony/pull/228, https://github.com/Codeception/module-symfony/pull/229 and https://github.com/Codeception/module-symfony/pull/230.

**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.9.0...3.9.1


### module-mezzio 4.1.0: 4.1.0

Released by [![](https://avatars.githubusercontent.com/u/152236?v=4&s=16){:height="16" width="16"} Slamdunk](https://github.com/Slamdunk) on 2026/04/08 14:18:15 / [Repository](https://github.com/Codeception/module-mezzio)   / [Releases](https://github.com/Codeception/module-mezzio/releases)



## What's Changed
* Migrate from container-interop to psr/container by **[luiscunhaafricainternetgroup](https://github.com/luiscunhaafricainternetgroup)** in https://github.com/Codeception/module-mezzio/pull/21


**Full Changelog**: https://github.com/Codeception/module-mezzio/compare/4.0.2...4.1.0


### module-symfony 3.9.0: 3.9.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/04/01 00:06:35 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Allow Symfony 8 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-symfony/pull/225
* Performance Optimizations and Code Audit by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/commit/768cdc6fa41dfd85f92b180ffccd90daa0fa26f4
* Run module tests using PHPUnit by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/commit/c37d23e5b6cae52a5b7ca47c87f27c1f524fb0cf


**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.8.0...3.9.0


### module-redis 3.2.3: 3.2.3

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2026/02/18 06:48:20 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)



## What's Changed
* Add support for sebastian/comparator v8 in https://github.com/Codeception/module-redis/pull/25


**Full Changelog**: https://github.com/Codeception/module-redis/compare/3.2.2...3.2.3


### module-webdriver 4.0.5: 4.0.5

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2026/02/18 06:32:29 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



## What's Changed
* Add support for PHPUnit 13 https://github.com/Codeception/module-webdriver/pull/145


**Full Changelog**: https://github.com/Codeception/module-webdriver/compare/4.0.4...4.0.5


### lib-innerbrowser 4.1.0: 4.1.0

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2026/02/18 06:25:58 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



## What's Changed
* chore(deps): add support for phpunit 13 in https://github.com/Codeception/lib-innerbrowser/pull/85
* chore(ci): remove obsolete workaround for php > 8.5 in https://github.com/Codeception/lib-innerbrowser/pull/86


**Full Changelog**: https://github.com/Codeception/lib-innerbrowser/compare/4.0.8...4.1.0


### Codeception 5.3.5: 5.3.5

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/02/18 06:22:46 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* PHP 8.5: Avoid accessing deprecated $http_response_header by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6924
* Add support for PHPUnit 13 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6925


**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.3.4...5.3.5


### lib-web 2.1.0: 2.1.0

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2026/02/06 15:23:02 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)



# [2.1.0](https://github.com/Codeception/lib-web/compare/2.0.1...2.1.0) (2026-02-06)


### Features

* add support for phpunit 13 ([[#23](https://github.com/Codeception/lib-web/issues/23)](https://github.com/Codeception/lib-web/issues/23)) ([a030a3a](https://github.com/Codeception/lib-web/commit/a030a3a22fc8e856b5957086794ed5403c7992d9))






### lib-asserts 3.2.0: 3.2.0

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2026/02/06 15:20:17 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



# [3.2.0](https://github.com/Codeception/lib-asserts/compare/3.1.0...3.2.0) (2026-02-06)


### Features

* add support for phpunit 13 ([[#20](https://github.com/Codeception/lib-asserts/issues/20)](https://github.com/Codeception/lib-asserts/issues/20)) ([f161e5d](https://github.com/Codeception/lib-asserts/commit/f161e5d3a9e5ae573ca01cfb3b5601ff5303df03))






### module-phpbrowser 4.0.0: 4.0.0

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2026/01/23 13:25:25 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)



# [4.0.0](https://github.com/Codeception/module-phpbrowser/compare/3.0.2...4.0.0) (2026-01-23)


### Features

* allow symfony 8 ([0c65e95](https://github.com/Codeception/module-phpbrowser/commit/0c65e956c1b355d0edb5b4c279265255ac4ac3f6))


### BREAKING CHANGES

* The native object return type was added to the doRequest() method of the Guzzle connector.
That might break code extending from this class.






### Codeception 5.3.4: 5.3.4

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/01/14 12:07:18 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* Use attributes syntax in gherkin:snippets by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6917
* PHP 8.5: Fix usage of deprecated $http_response_header by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6919
* Do not expect the register_argc_argv ini setting in cli for php >= 8.5 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6921


**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.3.3...5.3.4


### module-mongodb 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2026/01/09 15:54:01 / [Repository](https://github.com/Codeception/module-mongodb)   / [Releases](https://github.com/Codeception/module-mongodb/releases)



## What's Changed
* Fix CI, update PHP support and MongoDB driver by **[pbromb](https://github.com/pbromb)** in https://github.com/Codeception/module-mongodb/pull/18
* Drop support for PHP 8.0 + 8.1 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-mongodb/pull/19

## New Contributors
* **[pbromb](https://github.com/pbromb)** made their first contribution in https://github.com/Codeception/module-mongodb/pull/18
* **[W0rma](https://github.com/W0rma)** made their first contribution in https://github.com/Codeception/module-mongodb/pull/19

**Full Changelog**: https://github.com/Codeception/module-mongodb/compare/3.0.0...3.1.0


### module-asserts 3.3.0: 3.3.0

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2025/12/24 12:38:38 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)



## What's Changed
* Test against PHP 8.5 in https://github.com/Codeception/module-asserts/pull/34
* feat: add replacements for deprecated `assertContainsOnly()` and `assertNotContainsOnly()` + drop support for `lib-asserts` < 3.1 in https://github.com/Codeception/module-asserts/pull/35
  * `assertContainsNotOnlyArray()`
  * `assertContainsNotOnlyBool()`
  * `assertContainsNotOnlyCallable()`
  * `assertContainsNotOnlyFloat()`
  * `assertContainsNotOnlyInstancesOf()`
  * `assertContainsNotOnlyInt()`
  * `assertContainsNotOnlyIterable()`
  * `assertContainsNotOnlyNumeric()`
  * `assertContainsNotOnlyObject()`
  * `assertContainsNotOnlyResource()`
  * `assertContainsNotOnlyClosedResource()`
  * `assertContainsNotOnlyScalar()`
  * `assertContainsNotOnlyString()`
  * `assertContainsOnlyArray()`
  * `assertContainsOnlyBool()`
  * `assertContainsOnlyCallable()`
  * `assertContainsOnlyFloat()`
  * `assertContainsOnlyInt()`
  * `assertContainsOnlyIterable()`
  * `assertContainsOnlyNumeric()`
  * `assertContainsOnlyObject()`
  * `assertContainsOnlyResource()`
  * `assertContainsOnlyClosedResource()`
  * `assertContainsOnlyScalar()`
  * `assertContainsOnlyString()`


**Full Changelog**: https://github.com/Codeception/module-asserts/compare/3.2.1...3.3.0


### module-rest 3.4.3: 3.4.3

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2025/12/22 14:15:21 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



## What's Changed
* Allow softcreatr/jsonpath v1.0 in https://github.com/Codeception/module-rest/pull/120


**Full Changelog**: https://github.com/Codeception/module-rest/compare/3.4.2...3.4.3


### lib-asserts 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2025/12/22 08:25:52 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



# [3.1.0](https://github.com/Codeception/lib-asserts/compare/3.0.1...3.1.0) (2025-12-22)


### Features

* add replacements for deprecated assertContainsOnly() and assertNotContainsOnly() ([[#19](https://github.com/Codeception/lib-asserts/issues/19)](https://github.com/Codeception/lib-asserts/issues/19)) ([8e161f3](https://github.com/Codeception/lib-asserts/commit/8e161f38a71cdf3dc638c5427df21c0f01f12d13))
  * `assertContainsNotOnlyArray()`
  * `assertContainsNotOnlyBool()`
  * `assertContainsNotOnlyCallable()`
  * `assertContainsNotOnlyFloat()`
  * `assertContainsNotOnlyInstancesOf()`
  * `assertContainsNotOnlyInt()`
  * `assertContainsNotOnlyIterable()`
  * `assertContainsNotOnlyNumeric()`
  * `assertContainsNotOnlyObject()`
  * `assertContainsNotOnlyResource()`
  * `assertContainsNotOnlyClosedResource()`
  * `assertContainsNotOnlyScalar()`
  * `assertContainsNotOnlyString()`
  * `assertContainsOnlyArray()`
  * `assertContainsOnlyBool()`
  * `assertContainsOnlyCallable()`
  * `assertContainsOnlyFloat()`
  * `assertContainsOnlyInt()`
  * `assertContainsOnlyIterable()`
  * `assertContainsOnlyNumeric()`
  * `assertContainsOnlyObject()`
  * `assertContainsOnlyResource()`
  * `assertContainsOnlyClosedResource()`
  * `assertContainsOnlyScalar()`
  * `assertContainsOnlyString()`
* add support for php 8.5 [[#18](https://github.com/Codeception/lib-asserts/issues/18)](https://github.com/Codeception/lib-asserts/pull/18)






### module-yii2 v2.0.5: v2.0.5

Released by [![](https://avatars.githubusercontent.com/u/47294?v=4&s=16){:height="16" width="16"} samdark](https://github.com/samdark) on 2025/12/18 19:07:02 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



## What's Changed
* Fix missing recreateComponents in configureClient() breaks tests after v2 upgrade by **[Eseperio](https://github.com/Eseperio)** in https://github.com/Codeception/module-yii2/pull/143

## New Contributors
* **[Eseperio](https://github.com/Eseperio)** made their first contribution in https://github.com/Codeception/module-yii2/pull/143

**Full Changelog**: https://github.com/Codeception/module-yii2/compare/v2.0.4...v2.0.5


### module-rest 3.4.2: 3.4.2

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2025/12/18 12:02:38 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



## What's Changed
* Test against PHP 8.5 + drop support for PHP < 8.2 in https://github.com/Codeception/module-rest/pull/117
* Bump codeception/util-universalframework version to 2 in https://github.com/Codeception/module-rest/pull/118
* Add support for softcreatr/jsonpath v0.11 by **[npwvestjens](https://github.com/npwvestjens)** in https://github.com/Codeception/module-rest/pull/119

## New Contributors
* **[npwvestjens](https://github.com/npwvestjens)** made their first contribution in https://github.com/Codeception/module-rest/pull/119

**Full Changelog**: https://github.com/Codeception/module-rest/compare/3.4.1...3.4.2


### Codeception 5.3.3: 5.3.3

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/12/17 15:19:44 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* Fix empty data provider case by **[joester89](https://github.com/joester89)** in https://github.com/Codeception/Codeception/pull/6866
* Fix Composer `branch-alias` for feature releases 5.3.x by **[llaville](https://github.com/llaville)** in https://github.com/Codeception/Codeception/pull/6879
* Add guard before deleting directory by **[fabacino](https://github.com/fabacino)** in https://github.com/Codeception/Codeception/pull/6877
* Remove Reflection*::setAccessible() usage by **[Disservin](https://github.com/Disservin)** in https://github.com/Codeception/Codeception/pull/6869
* Update RunProcess.php: Removing MailCatcher by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/Codeception/pull/6815
* update readme links by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/Codeception/pull/6882
* chore: allow installation of lib-asserts v3 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6887
* Replace backtick with shell_exec to prevent php8.5 deprecation by **[craig-mcmahon](https://github.com/craig-mcmahon)** in https://github.com/Codeception/Codeception/pull/6892
* Readme updated: Contribution link fixed by **[Sunsetboy](https://github.com/Sunsetboy)** in https://github.com/Codeception/Codeception/pull/6895
* Update Cest.php: Minor rewording by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/Codeception/pull/6897
* Update composer.json: Updating description by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/Codeception/pull/6896
* Fix test for lib-asserts v3 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6899
* Avoid declaring nullable parameter implicitly in BuildCest by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6900
* Add support for never return type in DryRun by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6901
* Fix ci when using behat/gherkin v4.15 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6902
* Test against PHP 8.5 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6903
* CI: fix module-phpbrowser test in experimental build by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6904
* Bump actions/checkout from 3 to 6 by **[dependabot](https://github.com/dependabot)**[bot] in https://github.com/Codeception/Codeception/pull/6893
* Remove obsolete version check in tests by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6907
* Add support for iterable return type in DryRun by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6906
* Add support for symfony 8 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6898
* Use upper-cased suite names by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6909
* Update readme.md: Cleaning up Installation by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/Codeception/pull/6911
* Update Run.php: Adding `codecept run -g failed` by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/Codeception/pull/6910

## New Contributors
* **[joester89](https://github.com/joester89)** made their first contribution in https://github.com/Codeception/Codeception/pull/6866
* **[llaville](https://github.com/llaville)** made their first contribution in https://github.com/Codeception/Codeception/pull/6879
* **[Disservin](https://github.com/Disservin)** made their first contribution in https://github.com/Codeception/Codeception/pull/6869
* **[Sunsetboy](https://github.com/Sunsetboy)** made their first contribution in https://github.com/Codeception/Codeception/pull/6895
* **[dependabot](https://github.com/dependabot)**[bot] made their first contribution in https://github.com/Codeception/Codeception/pull/6893

**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.3.2...5.3.3


### module-redis 3.2.2: 3.2.2

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2025/12/16 07:40:07 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)



## What's Changed
* Test against PHP 8.5 in https://github.com/Codeception/module-redis/pull/24
* Allow PRedis version 3 by **[ChrisTitos](https://github.com/ChrisTitos)** in https://github.com/Codeception/module-redis/pull/23

## New Contributors
* **[ChrisTitos](https://github.com/ChrisTitos)** made their first contribution in https://github.com/Codeception/module-redis/pull/23

**Full Changelog**: https://github.com/Codeception/module-redis/compare/3.2.1...3.2.2


### lib-innerbrowser 4.0.8: 4.0.8

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2025/12/15 13:16:59 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



## What's Changed
* Fix PHP 8.5 deprecation warning in https://github.com/Codeception/lib-innerbrowser/pull/81
* Fix use statements (docs) in https://github.com/Codeception/lib-innerbrowser/pull/83
* Fix type error for element without form in https://github.com/Codeception/lib-innerbrowser/pull/82
* Allow symfony 8 in https://github.com/Codeception/lib-innerbrowser/pull/84


**Full Changelog**: https://github.com/Codeception/lib-innerbrowser/compare/4.0.7...4.0.8


### module-webdriver 4.0.4: 4.0.4

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2025/12/08 13:15:00 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



## What's Changed
* `pressKey`: Fixing typehint by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-webdriver/pull/141
* Bump CI dependencies in https://github.com/Codeception/module-webdriver/pull/143
* Allow installation of codeception/lib-web v2 in https://github.com/Codeception/module-webdriver/pull/144


**Full Changelog**: https://github.com/Codeception/module-webdriver/compare/4.0.3...4.0.4


### module-filesystem 3.0.2: 3.0.2

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2025/12/07 05:15:24 / [Repository](https://github.com/Codeception/module-filesystem)   / [Releases](https://github.com/Codeception/module-filesystem/releases)



## What's Changed
* Test against PHP 8.2 - 8.5 + drop PHP < 8.2 in https://github.com/Codeception/module-filesystem/pull/23
* Support symfony/finder v8 in https://github.com/Codeception/module-filesystem/pull/24

**Full Changelog**: https://github.com/Codeception/module-filesystem/compare/3.0.1...3.0.2


### lib-xml 1.1.1: 1.1.1

Released by [![](https://avatars.githubusercontent.com/u/20659830?v=4&s=16){:height="16" width="16"} W0rma](https://github.com/W0rma) on 2025/12/05 14:23:54 / [Repository](https://github.com/Codeception/lib-xml)   / [Releases](https://github.com/Codeception/lib-xml/releases)



## What's Changed
* Test against PHP 8.5 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-xml/pull/9
* Allow symfony/css-selector v8 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-xml/pull/10


**Full Changelog**: https://github.com/Codeception/lib-xml/compare/1.1.0...1.1.1


### module-symfony 3.8.0: 3.8.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/11/27 21:32:44 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Standardize to PHP 8.2 and PSR-4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/pull/217
* Add notifier assertions trait by **[d-mitrofanov-v](https://github.com/d-mitrofanov-v)** in https://github.com/Codeception/module-symfony/pull/220
* Simplify the module code by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/pull/222

## New Contributors
* **[d-mitrofanov-v](https://github.com/d-mitrofanov-v)** made their first contribution in https://github.com/Codeception/module-symfony/pull/220

**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.7.1...3.8.0


### lib-web 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/11/27 21:15:41 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)



## What's Changed
* Test against PHP 8.5 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-web/pull/19
* Allow Symfony 8 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-web/pull/20
* Update Web.php: Added hints that `seeCurrentUrlEquals` etc. are only … by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/lib-web/pull/18


**Full Changelog**: https://github.com/Codeception/lib-web/compare/2.0.0...2.0.1


### module-doctrine 3.3.0: 3.3.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/11/13 08:09:32 / [Repository](https://github.com/Codeception/module-doctrine)   / [Releases](https://github.com/Codeception/module-doctrine/releases)



## What's Changed
* Update Doctrine.php: Typo by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-doctrine/pull/43
* Remove Reflection*::setAccessible() calls by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-doctrine/pull/44
* Enable native lazy objects if possible to fix the CI when using symfony 8 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-doctrine/pull/45
* Fix deprecation warnings in doctrine/collections:2.4 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-doctrine/pull/46
* Drop PHP 8.1 + test against PHP 8.5 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-doctrine/pull/48
* Fix test with object id by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-doctrine/pull/47


**Full Changelog**: https://github.com/Codeception/module-doctrine/compare/3.2.0...3.3.0


### module-asserts 3.2.1: 3.2.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/10/29 14:44:06 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)



## What's Changed
* chore: allow installation of lib-asserts v3 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-asserts/pull/33


**Full Changelog**: https://github.com/Codeception/module-asserts/compare/3.2.0...3.2.1


### lib-asserts 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2025/10/23 13:00:30 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



## [3.0.1](https://github.com/Codeception/lib-asserts/compare/3.0.0...3.0.1) (2025-10-23)


### Bug Fixes

* re-add assertNotContainsEquals() because it is still part of phpunit ([5cd564a](https://github.com/Codeception/lib-asserts/commit/5cd564a7ea08000c1f491796c57103a1a4d41bb3))






### lib-innerbrowser 4.0.7: 4.0.7

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/10/23 05:53:45 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



## What's Changed
* Chore: allow codeception/lib-web v2 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-innerbrowser/pull/80


**Full Changelog**: https://github.com/Codeception/lib-innerbrowser/compare/4.0.6...4.0.7


### module-laravel 3.2.1: 3.2.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/09/25 22:49:38 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



## What's Changed
* Fix guard name implitic null issue by **[npwvestjens](https://github.com/npwvestjens)** in https://github.com/Codeception/module-laravel/pull/56

**Full Changelog**: https://github.com/Codeception/module-laravel/compare/3.2.0...3.2.1


### lib-xml 1.1.0: 1.1.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/09/22 05:26:43 / [Repository](https://github.com/Codeception/lib-xml)   / [Releases](https://github.com/Codeception/lib-xml/releases)



## What's Changed
* Test against PHP 8.3 + 8.4, drop PHP 8.0 + 8.1 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-xml/pull/5
* Add support for codeception/lib-web v2 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-xml/pull/8

**Full Changelog**: https://github.com/Codeception/lib-xml/compare/1.0.3...1.1.0


### lib-asserts 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2025/09/04 13:02:26 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



# [3.0.0](https://github.com/Codeception/lib-asserts/compare/2.2.0...3.0.0) (2025-09-04)






### lib-web 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2025/09/04 11:39:54 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)



# [2.0.0](https://github.com/Codeception/lib-web/compare/1.0.7...2.0.0) (2025-09-04)


### Bug Fixes

* **ci:** correct branch name ([f901da6](https://github.com/Codeception/lib-web/commit/f901da66668ddaeb8bb9dd2b1e8b19dd83e96b99))






### module-phpbrowser 3.0.2: 3.0.2

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2025/09/04 10:46:47 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)



## [3.0.2](https://github.com/Codeception/module-phpbrowser/compare/3.0.1...3.0.2) (2025-09-04)


### Bug Fixes

* Merge pull request [[#39](https://github.com/Codeception/module-phpbrowser/issues/39)](https://github.com/Codeception/module-phpbrowser/issues/39) from leobedrosian/fix-multipart-format-nested-arrays ([ff2ecb3](https://github.com/Codeception/module-phpbrowser/commit/ff2ecb354e5a48f80a492595ecb588b125fc9013))
* use local server in tests httpstat.us is down ([66fc8c5](https://github.com/Codeception/module-phpbrowser/commit/66fc8c5599a0191d31b7c9dd4618fe751ed92ea4))






### module-symfony 3.7.1: 3.7.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/08/07 11:35:08 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Fix profiler issue in https://github.com/Codeception/module-symfony/pull/216


**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.7.0...3.7.1


### module-symfony 3.7.0: 3.7.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/08/07 03:40:49 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Module code adapted for PHPStan in https://github.com/Codeception/module-symfony/pull/213
* Update to Symfony 7.3 in https://github.com/Codeception/module-symfony/pull/214


**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.6.0...3.7.0


### module-amqp 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/07/25 13:24:37 / [Repository](https://github.com/Codeception/module-amqp)   / [Releases](https://github.com/Codeception/module-amqp/releases)



### What's Changed
* added a reconnect configuration for ability to reconnect before each test by **[OtezVikentiy](https://github.com/OtezVikentiy)** in https://github.com/Codeception/module-amqp/pull/17
* Test against PHP 8.4 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-amqp/pull/20
* Explicitly declare parameter types as nullable by **[imba28](https://github.com/imba28)** in https://github.com/Codeception/module-amqp/pull/19

### New Contributors
* **[OtezVikentiy](https://github.com/OtezVikentiy)** made their first contribution in https://github.com/Codeception/module-amqp/pull/17
* **[imba28](https://github.com/imba28)** made their first contribution in https://github.com/Codeception/module-amqp/pull/19

**Full Changelog**: https://github.com/Codeception/module-amqp/compare/3.0.0...3.0.1


### module-symfony 3.6.0: 3.6.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/06/04 14:01:56 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Document new Symfony assertions by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/pull/208
* Fix parameter name in exception for case when Kernel has custom names… by **[prophetz](https://github.com/prophetz)** in https://github.com/Codeception/module-symfony/pull/199
* Update MailerAssertionsTrait.php: Adding Mailpit by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-symfony/pull/204
* Remove PHP 8.1 Support by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/pull/211
* Update ServicesAssertionsTrait.php: Adding another hint about private… by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-symfony/pull/210
* Replace kernel reboot with actual boot to reset services by **[Seros](https://github.com/Seros)** in https://github.com/Codeception/module-symfony/pull/209

## New Contributors
* **[prophetz](https://github.com/prophetz)** made their first contribution in https://github.com/Codeception/module-symfony/pull/199
* **[Seros](https://github.com/Seros)** made their first contribution in https://github.com/Codeception/module-symfony/pull/209

**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.5.1...3.6.0


### module-yii2 v2.0.4: v2.0.4

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2025/05/31 06:53:23 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



## [2.0.4](https://github.com/Codeception/module-yii2/compare/v2.0.3...v2.0.4) (2025-05-31)


### Bug Fixes

* fixes [[#131](https://github.com/Codeception/module-yii2/issues/131)](https://github.com/Codeception/module-yii2/issues/131) yiilogger may not be initialized in _failed ([b480bf1](https://github.com/Codeception/module-yii2/commit/b480bf18befdc8ede138f2f3a6b09a8989d11cb9))






### Codeception 5.3.2: 5.3.2

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/05/26 07:51:41 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* Rollback getSubscribedEvents Extension refactor by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6862

**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.3.1...5.3.2


### Codeception 5.3.1: 5.3.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/05/13 23:25:43 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* Issue 6857: Upddate Actor::__call() to have return type 'mixed' by **[troy-rudolph](https://github.com/troy-rudolph)** in https://github.com/Codeception/Codeception/pull/6858
* Fix auto-injection of the tester property by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6856

## New Contributors
* **[troy-rudolph](https://github.com/troy-rudolph)** made their first contribution in https://github.com/Codeception/Codeception/pull/6858

**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.3.0...5.3.1


### Codeception 5.2.2: 5.2.2

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/05/07 12:49:57 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* 5.2: Fix loading keywords in behat/gherkin v4.12 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6855


**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.2.1...5.2.2


### module-asserts 3.2.0: 3.2.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/05/07 03:33:49 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)



## What's Changed
* Bump lib-asserts dependency by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-asserts/pull/30
* Update to PHP 8.2, Codeception 5 and static analysis by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-asserts/pull/31


**Full Changelog**: https://github.com/Codeception/module-asserts/compare/3.1.0...3.2.0


### Codeception 5.3.0: 5.3.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/05/06 19:04:29 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* Update readme.md by **[rossaddison](https://github.com/rossaddison)** in https://github.com/Codeception/Codeception/pull/6834
* Fix loading keywords in behat/gherkin v4.12 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6839
* Update Scenario.php: Adding default value to `current()` by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/Codeception/pull/6798
* Simplify Step classes by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6842
* Simplify reporter classes by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6803
* Simplify Subscriber classes by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6843
* Fix AssertsTest CI pipeline by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6847
* Simplify Test classes by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6845
* Simplify Template classes by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6844
* Simplify Util classes by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6846
* Simplify src root classes by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6849
* Remove PHP 8.1 Support by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6848
* Migrate commands to use AsCommand attribute by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6850
* Add PHPStan by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/Codeception/pull/6851

## New Contributors
* **[rossaddison](https://github.com/rossaddison)** made their first contribution in https://github.com/Codeception/Codeception/pull/6834

**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.2.1...5.3.0


### module-doctrine 3.2.0: 3.2.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/04/25 05:14:21 / [Repository](https://github.com/Codeception/module-doctrine)   / [Releases](https://github.com/Codeception/module-doctrine/releases)



## What's Changed
* Update Doctrine.php: Adding upgrade instructions by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-doctrine/pull/29
* Declare nullable parameter types explicitly by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-doctrine/pull/31
* Fix support for doctrine/dbal v2 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-doctrine/pull/32
* PHP 8.4: Fix E_STRICT deprecation by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-doctrine/pull/34

**Full Changelog**: https://github.com/Codeception/module-doctrine/compare/3.1.0...3.2.0


### module-asserts 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/04/24 17:21:11 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)



## What's Changed
* Test against PHP 8.3 + 8.4, drop PHP 8.0 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-asserts/pull/28
* Add missing assertion tests by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-asserts/pull/29


**Full Changelog**: https://github.com/Codeception/module-asserts/compare/3.0.0...3.1.0


### module-yii2 v2.0.3: v2.0.3

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2025/04/01 13:18:15 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



## [2.0.3](https://github.com/Codeception/module-yii2/compare/v2.0.2...v2.0.3) (2025-04-01)


### Bug Fixes

* server params refactor broke  format ([8c789c9](https://github.com/Codeception/module-yii2/commit/8c789c94c1eb8c4ae0b5873c3a17ea9fda31994d))






### module-rest 3.4.1: 3.4.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/03/26 07:58:15 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



## What's Changed
* Allow installation of justinrainbow/json-schema:6.0 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-rest/pull/108
* Remove unnecessary files from Composer package by **[s1lver](https://github.com/s1lver)** in https://github.com/Codeception/module-rest/pull/111
* Show property name on failing JSON schema assertions by **[francislavoie](https://github.com/francislavoie)** in https://github.com/Codeception/module-rest/pull/105
* Fix tests for PHPUnit 12 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-rest/pull/113
* PHP 8.4: Avoid usage of the deprecated E_STRICT constant by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-rest/pull/109
* Allow softcreatr/jsonpath v0.10 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-rest/pull/115

## New Contributors
* **[s1lver](https://github.com/s1lver)** made their first contribution in https://github.com/Codeception/module-rest/pull/111
* **[francislavoie](https://github.com/francislavoie)** made their first contribution in https://github.com/Codeception/module-rest/pull/105

**Full Changelog**: https://github.com/Codeception/module-rest/compare/3.4.0...3.4.1


### lib-asserts 2.2.0: 2.2.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2025/03/10 20:42:27 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



* Add PHPStan assert PHPDoc annotations from PHPUnit by **[Lkopo](https://github.com/Lkopo)** in https://github.com/Codeception/lib-asserts/pull/13
* Reimplement assertions removed in PHPUnit 10/12 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-asserts/pull/14



### module-symfony 3.5.1: 3.5.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/03/09 23:04:32 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
Support Symfony 7.2 (https://github.com/Codeception/module-symfony/pull/203).
Added Symfony Translation assertions (https://github.com/Codeception/module-symfony/pull/205):
- `dontSeeFallbackTranslations`
- `dontSeeMissingTranslations`
- `grabDefinedTranslationsCount`
- `seeAllTranslationsDefined`
- `seeDefaultLocaleIs`
- `seeFallbackLocalesAre`
- `seeFallbackTranslationsCountLessThan`
- `seeMissingTranslationsCountLessThan`

Added Symfony Logger assertion (`dontSeeDeprecations`) (https://github.com/Codeception/module-symfony/pull/206).

**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.5.0...3.5.1


### module-db 3.2.2: 3.2.2

Released by [![](https://avatars.githubusercontent.com/u/4129631?v=4&s=16){:height="16" width="16"} szhajdu](https://github.com/szhajdu) on 2025/03/03 08:10:59 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



## What's Changed
* fix: properly quote table names with schema definition [#84](https://github.com/Codeception/module-db/issues/84) by **[sabee-bb](https://github.com/sabee-bb)** in https://github.com/Codeception/module-db/pull/86

## New Contributors
* **[sabee-bb](https://github.com/sabee-bb)** made their first contribution in https://github.com/Codeception/module-db/pull/86

**Full Changelog**: https://github.com/Codeception/module-db/compare/3.2.1...3.2.2


### module-yii2 v2.0.2: v2.0.2

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2025/03/02 16:01:43 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



## [2.0.2](https://github.com/Codeception/module-yii2/compare/v2.0.1...v2.0.2) (2025-03-02)


### Bug Fixes

* improve exception handling and code consistency ([d72f144](https://github.com/Codeception/module-yii2/commit/d72f1446146bed998de2c2df9e6f2da3228883c8))






### module-yii2 v2.0.1: v2.0.1

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2025/02/27 08:26:23 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



## [2.0.1](https://github.com/Codeception/module-yii2/compare/v2.0.0...v2.0.1) (2025-02-27)


### Bug Fixes

* check using isset instead of !== null for possibly non-existent property ([e30e595](https://github.com/Codeception/module-yii2/commit/e30e595d19ac059305dd2ff78ceb2df2c0ee621f))






### module-yii2 v2.0.0: v2.0.0

Released by [![](https://avatars.githubusercontent.com/in/15368?v=4&s=16){:height="16" width="16"} github-actions[bot]](https://github.com/apps/github-actions) on 2025/02/26 15:02:27 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



# [2.0.0](https://github.com/Codeception/module-yii2/compare/v1.1.12...v2.0.0) (2025-02-26)


### Bug Fixes

* call fixtures method ([5ff8868](https://github.com/Codeception/module-yii2/commit/5ff88682d0a9e2c0d8044bca04b85009ceb1c81e))
* **ci:** github token name ([e045ef5](https://github.com/Codeception/module-yii2/commit/e045ef59bff449c4ba92ee5ba4eb2a670b5f6b4f))
* **ci:** use dry run for automated release ([d8111f0](https://github.com/Codeception/module-yii2/commit/d8111f00cb5e1fe5395f0b255e53ff5eb31bba56))
* **cs:** add rules for docblocks ([0d98125](https://github.com/Codeception/module-yii2/commit/0d981258ef962f1bd3cbe948bba29221631a272f))
* **cs:** indent in phpdoc ([97610ed](https://github.com/Codeception/module-yii2/commit/97610ed08b341ab33c37ba4b9d49409eaef51438))
* dont add mails that were not sent ([7adc7f7](https://github.com/Codeception/module-yii2/commit/7adc7f7bda798139818853569c9b1d3fd3d5d9cf))
* load mailmethod config ([d536116](https://github.com/Codeception/module-yii2/commit/d53611637e9ce5291bd13ea1a5704f60828cd12c))
* phpstan types ([ab5ccc5](https://github.com/Codeception/module-yii2/commit/ab5ccc555c1907b7d19253a6435433f35bb76fe5))
* recreate baseline ([f9131bd](https://github.com/Codeception/module-yii2/commit/f9131bdf8f9b59192f20152a90a8c716c7fa8157))
* remove localeurls dependency and test case ([3bba227](https://github.com/Codeception/module-yii2/commit/3bba2271fb23ea145ff3dab666044a07599ac5c7))
* remove unused dep ([e763dee](https://github.com/Codeception/module-yii2/commit/e763dee616f1b75da68e8fe4a940ce8a99292ae2))
* run phpstan after codeception build ([9cff2c0](https://github.com/Codeception/module-yii2/commit/9cff2c0549fd380e5ad78e5537945acd97d9eae6))
* **sa:** use Assert::fail so that phpstan understand code doesn't continue ([117117e](https://github.com/Codeception/module-yii2/commit/117117e6cb6c4b5030b4072c5de34660973a1661))
* use runtimeexception when applicable ([4df941f](https://github.com/Codeception/module-yii2/commit/4df941fb8e49179eff1c5cec0d011843c71e5177))
* variable rename ([619fb2d](https://github.com/Codeception/module-yii2/commit/619fb2d13074183a8d7b52b443348e075825292d))


### Features

* allow mails to be intercepted using events ([dca7c44](https://github.com/Codeception/module-yii2/commit/dca7c446877d1e4143db9deb86a499df40af59ef))
* drop php8.1 php8.2 ([0b08f64](https://github.com/Codeception/module-yii2/commit/0b08f6481a93807dd7e9ce8b8ab22e937b25e923))
* Merge pull request [[#119](https://github.com/Codeception/module-yii2/issues/119)](https://github.com/Codeception/module-yii2/issues/119) from TavoNiievez/php_features ([49393a4](https://github.com/Codeception/module-yii2/commit/49393a454bcfaa323fd5cbdd3b51b3f01dfeb063))






### module-redis 3.2.1: 3.2.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2025/02/24 06:24:43 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)



* Test against PHP 8.4 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-redis/pull/20
* Support PHPUnit 12 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-redis/pull/21


### lib-web 1.0.7: 1.0.7

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2025/02/23 14:06:56 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)



* Declare nullable parameter types explicitly for PHP 8.4 compatibility by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-web/pull/12
* Test against PHP 8.4 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-web/pull/13
* Support PHPUnit 12 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-web/pull/14



### Codeception 5.2.1: 5.2.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/02/20 15:01:00 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* Support PHPUnit 12 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/Codeception/pull/6826
* Fix missing absolute path resolving in ParamsLoader by **[garvinhicking](https://github.com/garvinhicking)** in https://github.com/Codeception/Codeception/pull/6828

**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.2.0...5.2.1


### Codeception 5.2.0: 5.2.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/02/16 20:31:08 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* Fix FAIL message color highlighting by **[antonvolokha](https://github.com/antonvolokha)** in [#6754](https://github.com/Codeception/Codeception/issues/6754)
* Update the codebase to PHP 8.1 by **[TavoNiievez](https://github.com/TavoNiievez)** in [#6747](https://github.com/Codeception/Codeception/issues/6747)
* generate:cest: Adding `declare(strict_types=1);` and return type `void` to generated files by **[ThomasLandauer](https://github.com/ThomasLandauer)** in [#6736](https://github.com/Codeception/Codeception/issues/6736)
* Declare nullable parameter types explicitly by **[W0rma](https://github.com/W0rma)** in [#6774](https://github.com/Codeception/Codeception/issues/6774) , [#6775](https://github.com/Codeception/Codeception/issues/6775)
* chore: Included githubactions in the dependabot config ([#6471](https://github.com/Codeception/Codeception/issues/6471)) by **[SamMousa](https://github.com/SamMousa)** in [#6783](https://github.com/Codeception/Codeception/issues/6783)
* Added new option --disable-coverage-php to skip coverage.serialized report by **[adrenalinkin](https://github.com/adrenalinkin)** in [#6761](https://github.com/Codeception/Codeception/issues/6761)
* chore: add branch alias for main to fix composer install with dev deps by **[SamMousa](https://github.com/SamMousa)** in [#6787](https://github.com/Codeception/Codeception/issues/6787)
* chore(ci): prevent test CI running twice on PR branches by **[SamMousa](https://github.com/SamMousa)** in [#6788](https://github.com/Codeception/Codeception/issues/6788)
* Simplify classes by **[TavoNiievez](https://github.com/TavoNiievez)** in [#6767](https://github.com/Codeception/Codeception/issues/6767) , [#6750](https://github.com/Codeception/Codeception/issues/6750) , [#6764](https://github.com/Codeception/Codeception/issues/6764)
* PHP 8.4: `E_STRICT` deprecation by **[W0rma](https://github.com/W0rma)** in [#6802](https://github.com/Codeception/Codeception/issues/6802)
* Fix PHP 8.4 deprecation. by **[kagg-design](https://github.com/kagg-design)** in [#6811](https://github.com/Codeception/Codeception/issues/6811)
* Fix test suite names in bootstrap command by **[W0rma](https://github.com/W0rma)** in [#6813](https://github.com/Codeception/Codeception/issues/6813)
* Docs (minor) by **[ThomasLandauer](https://github.com/ThomasLandauer)** in [#6804](https://github.com/Codeception/Codeception/issues/6804) , [#6805](https://github.com/Codeception/Codeception/issues/6805) , [#6806](https://github.com/Codeception/Codeception/issues/6806) , 6807 , [#6792](https://github.com/Codeception/Codeception/issues/6792) , [#6810](https://github.com/Codeception/Codeception/issues/6810) , [#6751](https://github.com/Codeception/Codeception/issues/6751) , [#6744](https://github.com/Codeception/Codeception/issues/6744)

## New Contributors
* **[antonvolokha](https://github.com/antonvolokha)** made their first contribution in https://github.com/Codeception/Codeception/pull/6754
* **[adrenalinkin](https://github.com/adrenalinkin)** made their first contribution in https://github.com/Codeception/Codeception/pull/6761
* **[kagg-design](https://github.com/kagg-design)** made their first contribution in https://github.com/Codeception/Codeception/pull/6811

**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.1.2...5.2.0


### module-webdriver 4.0.3: 4.0.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2025/02/14 07:14:37 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



## What's Changed
* Support PHPUnit 12 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-webdriver/pull/140
* Fix incorrect documentation of log_js_error by **[SOHELAHMED7](https://github.com/SOHELAHMED7)** in https://github.com/Codeception/module-webdriver/pull/129
* Fix ChromeDriver links by **[blankse](https://github.com/blankse)** in https://github.com/Codeception/module-webdriver/pull/137
* `pressKey`: Fixing `@param string|array<string|string> $chars` by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-webdriver/pull/138
* Fix PHP 8.4 deprecation for E_STRICT constant by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-webdriver/pull/139
* Update WebDriver.php: reloadPage by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-webdriver/pull/125

## New Contributors
* **[SOHELAHMED7](https://github.com/SOHELAHMED7)** made their first contribution in https://github.com/Codeception/module-webdriver/pull/129
* **[blankse](https://github.com/blankse)** made their first contribution in https://github.com/Codeception/module-webdriver/pull/137

**Full Changelog**: https://github.com/Codeception/module-webdriver/compare/4.0.2...4.0.3


### lib-innerbrowser 4.0.6: 4.0.6

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2025/02/14 07:04:31 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



## What's Changed
* Support PHPUnit 12 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-innerbrowser/pull/77
* PHP 8.4: Fix E_STRICT deprecation by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-innerbrowser/pull/74


**Full Changelog**: https://github.com/Codeception/lib-innerbrowser/compare/4.0.5...4.0.6


### module-db 3.2.1: 3.2.1

Released by [![](https://avatars.githubusercontent.com/u/4129631?v=4&s=16){:height="16" width="16"} szhajdu](https://github.com/szhajdu) on 2025/02/06 19:56:35 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



## What's Changed
* fix: allow uppercase table names by quoting the table name when fetching the primary key of a table in PostgreSQL by **[jandrusku](https://github.com/jandrusku)** in https://github.com/Codeception/module-db/pull/82

## New Contributors
* **[jandrusku](https://github.com/jandrusku)** made their first contribution in https://github.com/Codeception/module-db/pull/82

**Full Changelog**: https://github.com/Codeception/module-db/compare/3.2.0...3.2.1


### module-db 3.2.0: 3.2.0

Released by [![](https://avatars.githubusercontent.com/u/4129631?v=4&s=16){:height="16" width="16"} szhajdu](https://github.com/szhajdu) on 2025/01/31 22:25:44 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



## What's Changed
* test: Run test against PHP 8.3 by **[szhajdu](https://github.com/szhajdu)** in https://github.com/Codeception/module-db/pull/71
* docs: Use short array syntax for consistency by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-db/pull/72
* feat: Configure nullable types explicitly by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-db/pull/73
* test: /opt/mssql-tools/bin/sqlcmd tool not found in given path by **[szhajdu](https://github.com/szhajdu)** in https://github.com/Codeception/module-db/pull/80
* test: Run test against PHP 8.4 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-db/pull/77
* test: Avoid deprecated direct access to driver and dbh property by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-db/pull/81
* docs: Fix yaml format in PHPDoc and remove duplication by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-db/pull/78
* chore: Remove unnecessary files from Composer package by **[s1lver](https://github.com/s1lver)** in https://github.com/Codeception/module-db/pull/83

## New Contributors
* **[ThomasLandauer](https://github.com/ThomasLandauer)** made their first contribution in https://github.com/Codeception/module-db/pull/78
* **[s1lver](https://github.com/s1lver)** made their first contribution in https://github.com/Codeception/module-db/pull/83

**Full Changelog**: https://github.com/Codeception/module-db/compare/3.1.4...3.2.0


### module-laravel 3.2.0: 3.2.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2025/01/13 11:42:45 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



## What's Changed
* fix: use the request object resolved from the app container as parameter to kernel's terminate method call by **[countless-integers](https://github.com/countless-integers)** in https://github.com/Codeception/module-laravel/pull/52
* Call `forgetBootstrappers` after test by **[asanikovich](https://github.com/asanikovich)** in https://github.com/Codeception/module-laravel/pull/53

**Full Changelog**: https://github.com/Codeception/module-laravel/compare/3.1.1...3.2.0


### module-yii2 1.1.12: 1.1.12

Released by [![](https://avatars.githubusercontent.com/u/47294?v=4&s=16){:height="16" width="16"} samdark](https://github.com/samdark) on 2024/12/09 14:36:21 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



- Un-finalized module class (@samdark)


### module-yii2 1.1.11: 1.1.11

Released by [![](https://avatars.githubusercontent.com/u/47294?v=4&s=16){:height="16" width="16"} samdark](https://github.com/samdark) on 2024/12/08 10:21:37 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



- Fix PHP 8.4 deprecation warnings (@W0rma)
- Fix broken `amLoggedInAs()` (@warkadiuszz)
- Improved typing (@SamMousa)


### module-symfony 3.5.0: 3.5.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2024/11/14 05:59:41 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



# 🎉 Release 3.5.0

🆕 **New Assertions**

you can now use all Symfony assertions directly in Codeception with the `$I->` syntax.

- Browser assertions:

```
assertBrowserCookieValueSame
assertBrowserHasCookie
assertBrowserNotHasCookie
assertRequestAttributeValueSame
assertResponseCookieValueSame
assertResponseFormatSame
assertResponseHasCookie
assertResponseHasHeader
assertResponseHeaderNotSame
assertResponseHeaderSame
assertResponseIsSuccessful
assertResponseIsUnprocessable
assertResponseNotHasCookie
assertResponseNotHasHeader
assertResponseRedirects
assertResponseStatusCodeSame
```

- DomCrawler assertions:

```
assertCheckboxChecked
assertCheckboxNotChecked
assertInputValueNotSame
assertInputValueSame
assertPageTitleContains
assertPageTitleSame
assertSelectorExists
assertSelectorNotExists
assertSelectorTextContains
assertSelectorTextNotContains
assertSelectorTextSame
```

- HttpClient assertions:
```
assertHttpClientRequest
assertHttpClientRequestCount
assertNotHttpClientRequest
```

- Mailer assertions:

```
assertEmailCount
assertEmailIsQueued
assertEmailIsNotQueued
assertQueuedEmailCount
```


- Form assertions:

```
assertFormValue
assertNoFormValue
```

🔧 Other Changes
* `cache_router` documentation enhancement by **[rtwent](https://github.com/rtwent)** in https://github.com/Codeception/module-symfony/pull/195
* Simplify module logic in https://github.com/Codeception/module-symfony/pull/196
* PHP 8.4 compatibility: nullable types and tests by **[W0rma](https://github.com/W0rma)** in [#197](https://github.com/Codeception/module-symfony/issues/197) and [#201](https://github.com/Codeception/module-symfony/issues/201)

🚀 Enjoy the new features and keep building better tests!


### New Contributors
* **[rtwent](https://github.com/rtwent)** made their first contribution in https://github.com/Codeception/module-symfony/pull/195

**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.4.0...3.5.0


### lib-innerbrowser 4.0.5: 4.0.5

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/09/13 05:15:37 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Fix name of unsetHttpHeader method [#71](https://github.com/Codeception/lib-innerbrowser/issues/71)


### lib-innerbrowser 4.0.4: 4.0.4

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/09/13 05:14:55 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Declare nullable parameter types explicitly by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/lib-innerbrowser/pull/70
* InnerBrowser.php: Deprecate `deleteHeader` in favor of `unsetHeader` by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/lib-innerbrowser/pull/69


### module-webdriver 4.0.2: 4.0.2

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2024/08/10 00:21:53 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



## What's Changed
* Update WebDriver.php: Minor by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-webdriver/pull/131
* Update WebDriver.php: executeJS: Removing jQuery by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-webdriver/pull/127
* Update WebDriver.php: Minor by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-webdriver/pull/123
* Declare nullable parameter types explicitly by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-webdriver/pull/134
* Improper Exception Handling in _closeSession Function by **[eXorus](https://github.com/eXorus)** in https://github.com/Codeception/module-webdriver/pull/133

## New Contributors
* **[W0rma](https://github.com/W0rma)** made their first contribution in https://github.com/Codeception/module-webdriver/pull/134

**Full Changelog**: https://github.com/Codeception/module-webdriver/compare/4.0.1...4.0.2


### module-redis 3.2.0: 3.2.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/07/28 11:47:55 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)



* Allow sebastian/comparator ^6.0 to support PHPUnit 11 by **[maryo](https://github.com/maryo)** in https://github.com/Codeception/module-redis/pull/19



### module-rest 3.4.0: 3.4.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2024/07/12 06:34:39 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



## What's Changed
* Use FQN for public methods by **[erickskrauch](https://github.com/erickskrauch)** in https://github.com/Codeception/module-rest/pull/97
* Changing double quotes to single quotes in the docs by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-rest/pull/102
* Allow softcreatr/jsonpath v0.9 + justinrainbow/json-schema v5.3 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-rest/pull/99
* Test against PHP 8.2 + 8.3 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-rest/pull/101
* Relax parameter types to allow filters like "array:empty" in JsonType by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-rest/pull/107
* Add unsetHttpHeader() + deprecate deleteHeader() by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-rest/pull/106

## New Contributors
* **[erickskrauch](https://github.com/erickskrauch)** made their first contribution in https://github.com/Codeception/module-rest/pull/97
* **[W0rma](https://github.com/W0rma)** made their first contribution in https://github.com/Codeception/module-rest/pull/99

**Full Changelog**: https://github.com/Codeception/module-rest/compare/3.3.2...3.4.0


### module-symfony 3.4.0: 3.4.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2024/06/09 13:34:44 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Added Symfony Validator assertions in https://github.com/Codeception/module-symfony/pull/189
* Require `tests/bootstrap.php` if exists, to load all necessary `.env` files in https://github.com/Codeception/module-symfony/pull/190
* Added `amLoggedInWithToken` method by **[codedge](https://github.com/codedge)** in https://github.com/Codeception/module-symfony/pull/182
* `grabParameter`: Adding info about `bind` by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-symfony/pull/193
* Added tests for Symfony 7.1 in https://github.com/Codeception/module-symfony/pull/194

## New Contributors
* **[codedge](https://github.com/codedge)** made their first contribution in https://github.com/Codeception/module-symfony/pull/182

**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.3.2...3.4.0


### module-db 3.1.4: 3.1.4

Released by [![](https://avatars.githubusercontent.com/u/4129631?v=4&s=16){:height="16" width="16"} szhajdu](https://github.com/szhajdu) on 2024/05/16 20:15:44 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



## What's Changed
* Support ODBC 18 in tests by **[szhajdu](https://github.com/szhajdu)** in https://github.com/Codeception/module-db/pull/66
* Validate PSR12 codestyle with PHPCS [#69](https://github.com/Codeception/module-db/issues/69) by **[szhajdu](https://github.com/szhajdu)** in https://github.com/Codeception/module-db/pull/70


**Full Changelog**: https://github.com/Codeception/module-db/compare/3.1.3...3.1.4


### module-doctrine2 3.0.4: 3.0.4

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2024/04/04 16:33:24 / [Repository](https://github.com/Codeception/module-doctrine2)   / [Releases](https://github.com/Codeception/module-doctrine2/releases)



## What's Changed
* Test against PHP 8.2 + 8.3 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-doctrine2/pull/76
* Update composer.json: Adding `abandoned` by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-doctrine2/pull/80

**Full Changelog**: https://github.com/Codeception/module-doctrine2/compare/3.0.3...3.0.4


### module-symfony 3.3.2: 3.3.2

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2024/03/18 15:08:50 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Fix: runSymfonyConsoleCommand ignores specific options in https://github.com/Codeception/module-symfony/pull/188


**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.3.1...3.3.2


### module-symfony 3.3.1: 3.3.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2024/03/15 20:36:03 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Renaming Doctrine2 to Doctrine by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-symfony/pull/184
* Ignore fragments when checking routes by **[cs278](https://github.com/cs278)** in https://github.com/Codeception/module-symfony/pull/185

**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.3.0...3.3.1


### Codeception 5.1.2: 5.1.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/03/07 07:22:27 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Prevent unrelated error from being displayed if a scenario step has failed by **[craig-mcmahon](https://github.com/craig-mcmahon)** in [#6743](https://github.com/Codeception/Codeception/issues/6743)
* Replace Laravel5 with Laravel module in module installation suggestion by **[W0rma](https://github.com/W0rma)** in [#6742](https://github.com/Codeception/Codeception/issues/6742)


### module-db 3.1.3: 3.1.3

Released by [![](https://avatars.githubusercontent.com/u/4129631?v=4&s=16){:height="16" width="16"} szhajdu](https://github.com/szhajdu) on 2024/03/04 19:29:12 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



## What's Changed
* [bugfix] [#49](https://github.com/Codeception/module-db/issues/49) Fix last insert id return type in case of dblib (3.x) by **[szhajdu](https://github.com/szhajdu)** in https://github.com/Codeception/module-db/pull/56

## New Contributors
* **[szhajdu](https://github.com/szhajdu)** made their first contribution in https://github.com/Codeception/module-db/pull/56

**Full Changelog**: https://github.com/Codeception/module-db/compare/3.1.2...3.1.3


### Codeception 5.1.1: 5.1.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/02/23 21:53:22 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Reimplemented coverage:exclude option for PHPUnit 11 in [#6739](https://github.com/Codeception/Codeception/issues/6739)
* Improved output of Bootstrap command  by **[ThomasLandauer](https://github.com/ThomasLandauer)** in [#6735](https://github.com/Codeception/Codeception/issues/6735)


### module-doctrine 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2024/02/17 22:38:06 / [Repository](https://github.com/Codeception/module-doctrine)   / [Releases](https://github.com/Codeception/module-doctrine/releases)



## What's Changed
* Support doctrine/orm v3 + doctrine/dbal v4 by **[W0rma](https://github.com/W0rma)** and **[Victor-Truhanovich](https://github.com/Victor-Truhanovich)** in https://github.com/Codeception/module-doctrine/pull/26
* Test against PHP 8.2 + 8.3 by **[W0rma](https://github.com/W0rma)**
* Remove version number from the module name by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-doctrine/pull/28



### module-webdriver 3.2.2: 3.2.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/02/16 14:01:34 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Fix namespace mismatch of ActionSequence by **[mbrodala](https://github.com/mbrodala)** in https://github.com/Codeception/module-webdriver/pull/116
* Fix type error when using `seeLink` by **[craig-mcmahon](https://github.com/craig-mcmahon)** in https://github.com/Codeception/module-webdriver/pull/119
* Fix WebDriver connection exception handling by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-webdriver/pull/121


### module-webdriver 4.0.1: 4.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/02/16 12:54:25 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



## What's Changed
* Minor: Newer array syntax by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-webdriver/pull/115
* Fix namespace mismatch of ActionSequence by **[mbrodala](https://github.com/mbrodala)** in https://github.com/Codeception/module-webdriver/pull/116
* Removing self-closing slashes by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-webdriver/pull/117
* Fix type error when using `seeLink` by **[craig-mcmahon](https://github.com/craig-mcmahon)** in https://github.com/Codeception/module-webdriver/pull/119
* disable-gpu argument no longer needed by **[marcovtwout](https://github.com/marcovtwout)** in https://github.com/Codeception/module-webdriver/pull/113
* Update configuration for Selenium Server v4 by **[marcovtwout](https://github.com/marcovtwout)** in https://github.com/Codeception/module-webdriver/pull/114
* Support PHPUnit 11 by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-webdriver/pull/120
* Fix WebDriver connection exception handling by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-webdriver/pull/121

## New Contributors
* **[craig-mcmahon](https://github.com/craig-mcmahon)** made their first contribution in https://github.com/Codeception/module-webdriver/pull/119
* **[marcovtwout](https://github.com/marcovtwout)** made their first contribution in https://github.com/Codeception/module-webdriver/pull/113

**Full Changelog**: https://github.com/Codeception/module-webdriver/compare/4.0.0...4.0.1


### lib-xml 1.0.3: 1.0.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/02/06 21:06:24 / [Repository](https://github.com/Codeception/lib-xml)   / [Releases](https://github.com/Codeception/lib-xml/releases)



* Removed dependency on PHPUnit


### lib-web 1.0.6: 1.0.6

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/02/06 20:50:54 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)



* Support PHPUnit 11 by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/lib-web/pull/11
* Adding details to `grabAttributeFrom()` by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/lib-web/pull/10



### Codeception 5.1.0: 5.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/02/04 13:52:44 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Support PHPUnit 11

Note: PHPUnit 11 does not support excluding files from code coverage report


### lib-innerbrowser 4.0.3: 4.0.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/02/02 20:37:41 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Support PHPUnit 11 by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/lib-innerbrowser/pull/67


### lib-web 1.0.5: 1.0.5

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2024/01/13 11:56:59 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)



* Fixing Markdown Code Syntax by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/lib-web/pull/9


### module-db 3.1.2: 3.1.2

Released by [![](https://avatars.githubusercontent.com/u/1256298?v=4&s=16){:height="16" width="16"} sergeyklay](https://github.com/sergeyklay) on 2024/01/12 08:19:37 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



## What's Changed
* Fix Db::executeQuery() for null parameter by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-db/pull/63

## New Contributors
* **[W0rma](https://github.com/W0rma)** made their first contribution in https://github.com/Codeception/module-db/pull/63

**Full Changelog**: https://github.com/Codeception/module-db/compare/3.1.1...3.1.2


### module-symfony 3.3.0: 3.3.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2024/01/11 22:17:26 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Improved support for PHP 8.1, removed support for PHP 8.0
* Symfony 6.4 Support ( https://github.com/Codeception/module-symfony/pull/177 )
* Fix return type of `grabSecurityService` for compatibility with Symfony 7.0 by **[W0rma](https://github.com/W0rma)** in https://github.com/Codeception/module-symfony/pull/178
* Test on Symfony 7.0 ( https://github.com/Codeception/module-symfony/pull/180 )
* Minor formating by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-symfony/pull/179


**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.2.0...3.3.0


### module-yii2 1.1.10: 1.1.10

Released by [![](https://avatars.githubusercontent.com/u/47294?v=4&s=16){:height="16" width="16"} samdark](https://github.com/samdark) on 2024/01/10 05:57:11 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



- [#93](https://github.com/Codeception/module-yii2/issues/93): Fix symfony/browser-kit incompatibility (@jafaripur)
- [#91](https://github.com/Codeception/module-yii2/issues/91): Fix parallel sessions with `$I->haveFriend()` when no session is active (@michaelarnauts)


### module-symfony 3.2.0: 3.2.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2024/01/02 03:14:29 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Deprecate event triggered assertions by **[xEdelweiss](https://github.com/xEdelweiss)** in https://github.com/Codeception/module-symfony/pull/169
* Update event assertions by **[xEdelweiss](https://github.com/xEdelweiss)** in https://github.com/Codeception/module-symfony/pull/168
* Add seeEvent/dontSeeEvent event assertions by **[xEdelweiss](https://github.com/xEdelweiss)** in https://github.com/Codeception/module-symfony/pull/173
* Various improvements by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/pull/171
* EventsAssertionsTrait refactor and Symfony 6.3 Support by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/pull/175

## New Contributors
* **[xEdelweiss](https://github.com/xEdelweiss)** made his first contribution in https://github.com/Codeception/module-symfony/pull/169

**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.1.1...3.2.0


### Codeception 5.0.13: 5.0.13

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/12/22 19:46:56 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Add actor to Cest tests dataProviders by **[weeg](https://github.com/weeg)** in [#6696](https://github.com/Codeception/Codeception/issues/6696)
* Support symfony 7 by **[W0rma](https://github.com/W0rma)** in [#6723](https://github.com/Codeception/Codeception/issues/6723)
* Avoid infinite loop while waiting for all running tests to finish by **[MarcelBolten](https://github.com/MarcelBolten)** in [#6710](https://github.com/Codeception/Codeception/issues/6710)
* Add missing "Attribute::IS_REPEATABLE" to DataProvider attribute by **[Fahl-Design](https://github.com/Fahl-Design)** in [#6715](https://github.com/Codeception/Codeception/issues/6715)
* Support binary data intest examples by **[pongee](https://github.com/pongee)** in [#6708](https://github.com/Codeception/Codeception/issues/6708)
* Improve rendering of $I->assertThat step by **[jtheuerkauf](https://github.com/jtheuerkauf)** in [#6719](https://github.com/Codeception/Codeception/issues/6719)


### module-phpbrowser 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/12/08 19:46:06 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)



* Support for symfony/browser-kit v7



### lib-xml 1.0.2: 1.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/12/08 19:33:31 / [Repository](https://github.com/Codeception/lib-xml)   / [Releases](https://github.com/Codeception/lib-xml/releases)



* Support symfony/css-selector v7


### module-filesystem 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/12/08 19:24:04 / [Repository](https://github.com/Codeception/module-filesystem)   / [Releases](https://github.com/Codeception/module-filesystem/releases)



* Support symfony/finder v7


### lib-web 1.0.4: 1.0.4

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/12/01 11:38:48 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)



* Support Symfony 7 by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/lib-web/pull/8


### module-db 3.1.1: 3.1.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/12/01 11:34:57 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



* Fix dump loading (adds advice to increase pcre.backtrack_limit) by **[rizort](https://github.com/rizort)** in https://github.com/Codeception/module-db/pull/46
* [bugfix] [#47](https://github.com/Codeception/module-db/issues/47) Malformed UTF-8 characters, possibly incorrectly encoded by **[cybd](https://github.com/cybd)** in https://github.com/Codeception/module-db/pull/48


### lib-innerbrowser 4.0.2: 4.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/12/01 11:28:55 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Support Symfony 7.x by **[pfuhrmann](https://github.com/pfuhrmann)** in https://github.com/Codeception/lib-innerbrowser/pull/66


### lib-web 1.0.3: 1.0.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/11/27 06:43:46 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)



* Minor: Newer array syntax by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/lib-web/pull/6



### lib-innerbrowser 4.0.1: 4.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/11/16 16:25:42 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Use FQN for public methods by **[erickskrauch](https://github.com/erickskrauch)** in https://github.com/Codeception/lib-innerbrowser/pull/63
* Fix numeric key in form by **[janfejtek](https://github.com/janfejtek)** in https://github.com/Codeception/lib-innerbrowser/pull/64


### Codeception 5.0.12: 5.0.12

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/10/15 18:28:39 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Wait for all tests to finish before accessing the serialized test results by **[MarcelBolten](https://github.com/MarcelBolten)** in [#6702](https://github.com/Codeception/Codeception/issues/6702)
* Updated Support Ukraine link in version string


### module-mezzio 4.0.2: 4.0.2

Released by [![](https://avatars.githubusercontent.com/u/152236?v=4&s=16){:height="16" width="16"} Slamdunk](https://github.com/Slamdunk) on 2023/09/22 05:57:54 / [Repository](https://github.com/Codeception/module-mezzio)   / [Releases](https://github.com/Codeception/module-mezzio/releases)



## What's Changed
* Added support for diactoros v3. by **[luiscunhaafricainternetgroup](https://github.com/luiscunhaafricainternetgroup)** in https://github.com/Codeception/module-mezzio/pull/17

## New Contributors
* **[luiscunhaafricainternetgroup](https://github.com/luiscunhaafricainternetgroup)** made their first contribution in https://github.com/Codeception/module-mezzio/pull/17

**Full Changelog**: https://github.com/Codeception/module-mezzio/compare/4.0.1...4.0.2


### Codeception 5.0.11: 5.0.11

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/08/22 06:53:38 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



## What's Changed
* fix sharding for empty tests file by **[SamMousa](https://github.com/SamMousa)** in https://github.com/Codeception/Codeception/pull/6667
* Add AllowDynamicProperties attribute to Unit by **[erickskrauch](https://github.com/erickskrauch)** in https://github.com/Codeception/Codeception/pull/6666
* Include mock expectations in assertion count  by **[rene-bos](https://github.com/rene-bos)** in https://github.com/Codeception/Codeception/pull/6672
* Allow multiple test dependencies by **[mbrodala](https://github.com/mbrodala)** in https://github.com/Codeception/Codeception/pull/6676
* Fix JUnitReporter compatibility with PHPUnit 10.3 by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/Codeception/pull/6685

## New Contributors
* **[rene-bos](https://github.com/rene-bos)** made their first contribution in https://github.com/Codeception/Codeception/pull/6672
* **[mbrodala](https://github.com/mbrodala)** made their first contribution in https://github.com/Codeception/Codeception/pull/6676

**Full Changelog**: https://github.com/Codeception/Codeception/compare/5.0.10...5.0.11


### module-phalcon5 v2.0.1: v2.0.1

Released by [![](https://avatars.githubusercontent.com/u/1073784?v=4&s=16){:height="16" width="16"} niden](https://github.com/niden) on 2023/08/03 17:54:06 / [Repository](https://github.com/Codeception/module-phalcon5)   / [Releases](https://github.com/Codeception/module-phalcon5/releases)



Fixed getRawBody() return type [[#8](https://github.com/Codeception/module-phalcon5/issues/8)](https://github.com/Codeception/module-phalcon5/issues/8)


### module-yii2 1.1.9: 1.1.9

Released by [![](https://avatars.githubusercontent.com/u/47294?v=4&s=16){:height="16" width="16"} samdark](https://github.com/samdark) on 2023/06/16 03:52:10 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



- [#85](https://github.com/Codeception/module-yii2/issues/85): Fix the case for "yii" namespace in phpdoc (@ilyaplot)
- [#86](https://github.com/Codeception/module-yii2/issues/86): Use correct type declaration for amOnPage method (@erickskrauch)
- [#88](https://github.com/Codeception/module-yii2/issues/88): Enable object override to InitDbFixture during FixturesStore initialization (@PoohOka)


### lib-web 1.0.2: 1.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/04/18 20:33:22 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)



* Mentioning `<html>` tag requirement by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/lib-web/pull/4


### module-doctrine2 3.0.3: 3.0.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/04/18 19:38:46 / [Repository](https://github.com/Codeception/module-doctrine2)   / [Releases](https://github.com/Codeception/module-doctrine2/releases)



* Adding recommendation for Symfony users by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-doctrine2/pull/69


### module-doctrine2 3.0.2: 3.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/03/18 18:36:57 / [Repository](https://github.com/Codeception/module-doctrine2)   / [Releases](https://github.com/Codeception/module-doctrine2/releases)



* Documentation updates [#67](https://github.com/Codeception/module-doctrine2/issues/67) and [#68](https://github.com/Codeception/module-doctrine2/issues/68) by **[ThomasLandauer](https://github.com/ThomasLandauer)** 


### Codeception 5.0.10: 5.0.10

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/03/14 07:27:00 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* JUnitReporter: Fixed compatibility with PHPUnit 10.0.16 [#6656](https://github.com/Codeception/Codeception/issues/6656)
* Recorder extension: Fixed type error [#6643](https://github.com/Codeception/Codeception/issues/6643) by **[thomashohn](https://github.com/thomashohn)**
* Validate test filter pattern without warning [#6641](https://github.com/Codeception/Codeception/issues/6641) by **[dmitryuk](https://github.com/dmitryuk)**


### module-rest 2.0.3: 2.0.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/03/10 19:24:26 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Support softcreatr/jsonpath ^0.8


### Codeception 5.0.9: 5.0.9

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/11 14:42:09 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* JUnitReporter: Do not set 'useless' testsuite attribute in strict mode [#6635](https://github.com/Codeception/Codeception/issues/6635) by **[gileri](https://github.com/gileri)**
* Fixed static $defaultName deprecated in _completion command [#6633](https://github.com/Codeception/Codeception/issues/6633) by **[dmitryuk](https://github.com/dmitryuk)**
* Replaced object property assertions removed from PHPUnit 10



### module-yii2 1.1.8: 1.1.8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/10 18:54:49 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



* Fix last commit error by **[sunnyphp](https://github.com/sunnyphp)** in https://github.com/Codeception/module-yii2/pull/73
* update links by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-yii2/pull/75
* PHP 8.1: parse_str(): Passing null to parameter `[#1](https://github.com/Codeception/module-yii2/issues/1)` ($string) of type string is deprecated by **[uaoleg](https://github.com/uaoleg)** in https://github.com/Codeception/module-yii2/pull/80
* Upgrade dependencies to support PHPUnit 10 by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-yii2/pull/82



### lib-asserts 2.1.0: 2.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/10 18:37:43 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



* Reimplement property assertions removed from PHPUnit 10 by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/lib-asserts/pull/12
* Use FQN in PHPDoc type hints for classes and interfaces by **[Sweetchuck](https://github.com/Sweetchuck)** in https://github.com/Codeception/lib-asserts/pull/11





### module-rest 3.3.2: 3.3.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/09 18:16:01 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Reverted method signature changes accidentally released in 3.3.1


### module-soap 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/09 07:08:01 / [Repository](https://github.com/Codeception/module-soap)   / [Releases](https://github.com/Codeception/module-soap/releases)



* Updated dependencies


### module-mezzio 4.0.1: 4.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/09 06:57:42 / [Repository](https://github.com/Codeception/module-mezzio)   / [Releases](https://github.com/Codeception/module-mezzio/releases)



* Support codeception/lib-innerbrowser v4


### module-laravel 3.1.1: 3.1.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/09 06:44:51 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



* Support codeception/lib-innerbrowser v4


### module-lumen 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/09 06:43:17 / [Repository](https://github.com/Codeception/module-lumen)   / [Releases](https://github.com/Codeception/module-lumen/releases)



* Support codeception/lib-innerbrowser v4


### module-laminas 3.0.2: 3.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/09 06:36:25 / [Repository](https://github.com/Codeception/module-laminas)   / [Releases](https://github.com/Codeception/module-laminas/releases)



* Support codeception/lib-innerbrowser v4


### module-rest 3.3.1: 3.3.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/09 06:26:47 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Support codeception/lib-innerbrowser v4


### module-doctrine2 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/06 07:55:15 / [Repository](https://github.com/Codeception/module-doctrine2)   / [Releases](https://github.com/Codeception/module-doctrine2/releases)



* Fix deprecated string interpolation by **[Kolyunya](https://github.com/Kolyunya)** in https://github.com/Codeception/module-doctrine2/pull/59


### module-symfony 3.1.1: 3.1.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/06 07:50:11 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



* Allow installation of lib-innerbrowser v4 to support PHPUnit 10.


### module-webdriver 4.0.0: 4.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/03 22:06:31 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Supports PHPUnit 10


### Codeception 5.0.8: 5.0.8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/03 21:58:10 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Supports PHPUnit 10


### module-webdriver 3.2.1: 3.2.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/03 21:48:22 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* 3.x versions are compatible with PHPUnit 9 only


### lib-innerbrowser 4.0.0: 4.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/02/03 19:33:48 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Support for PHPUnit 10


### Codeception 5.0.7: 5.0.7

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/01/14 20:06:31 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Disabled phpcs checks in generated action files [#6621](https://github.com/Codeception/Codeception/issues/6621)
* `$I->wantTo()` no longer changes test title at runtime [#6622](https://github.com/Codeception/Codeception/issues/6622)
* Display correct failed step when failures and errors happened during test run [#6623](https://github.com/Codeception/Codeception/issues/6623)
* Fixed indentation of `step_decorators` in config files generated by `bootstrap` [#6624](https://github.com/Codeception/Codeception/issues/6624)
* Enabled `Conditional`, `Retry` and `tryTo` decorators in acceptance suite generated by `bootstrap` [#6624](https://github.com/Codeception/Codeception/issues/6624)  
* Improved handling of anonymous classes in parser [#6626](https://github.com/Codeception/Codeception/issues/6626)


### module-redis 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/01/13 21:20:53 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)



* Support for predis/predis v2


### module-cli 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2023/01/13 18:58:12 / [Repository](https://github.com/Codeception/module-cli)   / [Releases](https://github.com/Codeception/module-cli/releases)



* Unset SHELL_VERBOSITY environment variable before execution of command [#13](https://github.com/Codeception/module-cli/issues/13) 


### Codeception 5.0.6: 5.0.6

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/12/28 14:20:04 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Fixed `canSee` assertions in Unit format [#6610](https://github.com/Codeception/Codeception/issues/6610)
* `tryTo` methods must return boolean result [#6614](https://github.com/Codeception/Codeception/issues/6614)
* Fixed various issues with handling of `@skip` and `@incomplete` annotations and attributes in Cest format [#6617](https://github.com/Codeception/Codeception/issues/6617)
* Stopped adding `__mocked` field to mocks created by Stub library [#6620](https://github.com/Codeception/Codeception/issues/6620)
* Fixed deprecated string syntax in Run command [#6618](https://github.com/Codeception/Codeception/issues/6618) by **[shtiher-pp](https://github.com/shtiher-pp)**


### module-db 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/12/03 10:23:12 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



* Implemented `grabEntryFromDatabase` and `grabEntriesFromDatabase` methods by **[JesusTheHun](https://github.com/JesusTheHun)** in https://github.com/Codeception/module-db/pull/43
* Improved handling of auto_increment field in `haveInDatabase` tear down by **[JesusTheHun](https://github.com/JesusTheHun)** in https://github.com/Codeception/module-db/pull/44
* Add docker elements to ease local testing by **[JesusTheHun](https://github.com/JesusTheHun)** in https://github.com/Codeception/module-db/pull/42



### module-db 2.1.0: 2.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/12/03 10:22:30 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



* Implemented `grabEntryFromDatabase` and `grabEntriesFromDatabase` methods by **[JesusTheHun](https://github.com/JesusTheHun)** in https://github.com/Codeception/module-db/pull/43
* Improved handling of auto_increment field in `haveInDatabase` tear down by **[JesusTheHun](https://github.com/JesusTheHun)** in https://github.com/Codeception/module-db/pull/44
* Add docker elements to ease local testing by **[JesusTheHun](https://github.com/JesusTheHun)** in https://github.com/Codeception/module-db/pull/42



### Codeception 5.0.5: 5.0.5

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/11/20 11:33:41 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Don't disable test shuffling when --shard option is used ([#6605](https://github.com/Codeception/Codeception/issues/6605))
* Provided typed signatures for attributes ([#6600](https://github.com/Codeception/Codeception/issues/6600)) by **[mdoelker](https://github.com/mdoelker)**
* Support for Attributes in generated Actions files ([#6593](https://github.com/Codeception/Codeception/issues/6593)) by **[yesdevnull](https://github.com/yesdevnull)**
* Fixed expectNotToPerformAssertions in unit tests ([#6602](https://github.com/Codeception/Codeception/issues/6602)) by **[yesdevnull](https://github.com/yesdevnull)**


### module-laminas 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/11/20 11:03:09 / [Repository](https://github.com/Codeception/module-laminas)   / [Releases](https://github.com/Codeception/module-laminas/releases)



* Add public getter to access the application instance by **[fourhundredfour](https://github.com/fourhundredfour)** in https://github.com/Codeception/module-laminas/pull/20
* grabServiceFromContainer: Returned service is not always object by **[svycka](https://github.com/svycka)** in https://github.com/Codeception/module-laminas/pull/23


### module-laravel 2.3.0: 2.3.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/11/19 20:34:50 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



* Allow to set headers in module configuration by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-laravel/pull/47


### module-laravel 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/11/19 20:32:53 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



* Use the testing environment file specified in a suite by **[barmax](https://github.com/barmax)** in https://github.com/Codeception/module-laravel/pull/46
* Allow to set headers in module configuration by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-laravel/pull/47
* Remove Laravel6\ExceptionHandlerDecorator by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-laravel/pull/48



### Codeception 5.0.4: 5.0.4

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/10/30 19:21:03 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Execute FailFast subscriber before module _failed hooks [#6586](https://github.com/Codeception/Codeception/issues/6586) by **[yesdevnull](https://github.com/yesdevnull)**
* Fixed parsing of **[skip](https://github.com/skip)** annotation [#6596](https://github.com/Codeception/Codeception/issues/6596)
* Undeprecated untyped method arguments in Cest format [#6591](https://github.com/Codeception/Codeception/issues/6591)
* Removed unnecessary overrides of $resultAggregator property in Unit format and TestCaseWrapper [#6590](https://github.com/Codeception/Codeception/issues/6590)
* Print failure/error/warning/skipped/incomplete messages in HTML reports [#6595](https://github.com/Codeception/Codeception/issues/6595)
* Fixed counting of successful tests [#6595](https://github.com/Codeception/Codeception/issues/6595)


### module-webdriver 3.2.0: 3.2.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/10/15 19:26:14 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Optionally suppress cookie debug output in seeCookie(), dontSeeCookie(), resetCookie() and loadSessionSnapshot() methods by **[lolli42](https://github.com/lolli42)** in https://github.com/Codeception/module-webdriver/pull/111


### lib-innerbrowser 3.1.3: 3.1.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/10/03 15:36:06 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



## What's Changed
* fix: checkbox handling by **[SamMousa](https://github.com/SamMousa)** in https://github.com/Codeception/lib-innerbrowser/pull/60


**Full Changelog**: https://github.com/Codeception/lib-innerbrowser/compare/3.1.2...3.1.3


### Codeception 5.0.3: 5.0.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/09/30 15:48:28 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Fixed passing test result to dependent tests in unit tests ([#6580](https://github.com/Codeception/Codeception/issues/6580))
* Fixed `TypeError` when **[coversNothing](https://github.com/coversNothing)** annotation is used by Slamdunk ([#6582](https://github.com/Codeception/Codeception/issues/6582))
* `codecept init unit` creates `tests/Support` directory ([#6578](https://github.com/Codeception/Codeception/issues/6578))
* Fixed phar file url in `self-update` command by **[voku](https://github.com/voku)** ([#6563](https://github.com/Codeception/Codeception/issues/6563))
* Added message how to exit Codeception console by **[ThomasLandauer](https://github.com/ThomasLandauer)** ([#6561](https://github.com/Codeception/Codeception/issues/6561))
* Improved compatibility with PHPUnit 10


### lib-asserts 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/09/27 06:20:36 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



* Fix compatibility with PHPUnit 7 and 8.


### module-webdriver 1.4.1: 1.4.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/09/12 05:29:45 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Fixed negative tab offset crashes by **[webmaster777](https://github.com/webmaster777)** in https://github.com/Codeception/module-webdriver/pull/108


### module-webdriver 2.0.4: 2.0.4

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/09/12 05:28:56 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Fixed negative tab offset crashes by **[webmaster777](https://github.com/webmaster777)** in https://github.com/Codeception/module-webdriver/pull/108


### module-webdriver 3.1.3: 3.1.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/09/12 04:57:16 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Fixed negative tab offset crashes by **[webmaster777](https://github.com/webmaster777)** in https://github.com/Codeception/module-webdriver/pull/108
* Documentation updates by **[luke-](https://github.com/luke-)** and **[salmanlt](https://github.com/salmanlt)**



### lib-xml 1.0.1: 1.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/09/11 14:13:11 / [Repository](https://github.com/Codeception/lib-xml)   / [Releases](https://github.com/Codeception/lib-xml/releases)



* Fixed param annotations


### module-rest 3.3.0: 3.3.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/08/22 07:11:50 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Improved handling of boolean and null values in xpath methods ([#88](https://github.com/Codeception/module-rest/issues/88)) by **[pamoller](https://github.com/pamoller)**


### Codeception 5.0.2: 5.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/08/20 18:24:07 / [Repository](https://github.com/Codeception/Codeception)   / [Releases](https://github.com/Codeception/Codeception/releases)



* Fixed remote code coverage for namespaced suites ([#6533](https://github.com/Codeception/Codeception/issues/6533))
* Fixed data provider in abstract Cest class **[p-golovin](https://github.com/p-golovin)** ([#6560](https://github.com/Codeception/Codeception/issues/6560))
* Fixed issue when include groups and test groups empty **[geega](https://github.com/geega)** ([#6557](https://github.com/Codeception/Codeception/issues/6557))


### module-rest 3.2.0: 3.2.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/08/13 12:18:30 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Add (dont)seeResponseJsonXpathEvaluatesTo methods [#85](https://github.com/Codeception/module-rest/issues/85)
* Fixed return type of grabHttpHeader method  [#86](https://github.com/Codeception/module-rest/issues/86) 


### module-laravel 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2022/08/07 15:25:34 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



- Minor bug fix: Assign default value to client property by **[Naktibalda](https://github.com/Naktibalda)** ([#44](https://github.com/Codeception/module-laravel/issues/44))


### module-phpbrowser 2.5.0: 2.5.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/08/06 13:44:12 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)



* 2.5 branch makes Codeception 5 compatible with Symfony 4.4 components


### module-webdriver 3.1.2: 3.1.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/07/27 09:10:01 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Fix type error in PHP 8.1 when converting ms to sec [#103](https://github.com/Codeception/module-webdriver/issues/103)


### module-webdriver 2.0.3: 2.0.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/07/27 09:08:02 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Fix type error in PHP 8.1 when converting ms to sec [#103](https://github.com/Codeception/module-webdriver/issues/103)


### module-datafactory 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/07/18 16:39:04 / [Repository](https://github.com/Codeception/module-datafactory)   / [Releases](https://github.com/Codeception/module-datafactory/releases)



* Support for Codeception 5.0


### module-yii2 1.1.7: 1.1.7

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/07/15 18:10:54 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



* Fix compatibility with Codeception 5.0.0-RC6 [#72](https://github.com/Codeception/module-yii2/issues/72) 


### module-yii2 1.1.6: 1.1.6

Released by [![](https://avatars.githubusercontent.com/u/47294?v=4&s=16){:height="16" width="16"} samdark](https://github.com/samdark) on 2022/06/21 11:05:32 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



- [#8](https://github.com/Codeception/module-yii2/issues/8): Add log from Yii to artifacts when test fails (@aywan)
- [#65](https://github.com/Codeception/module-yii2/issues/65): Codeception 5 support (@developedsoftware and **[TavoNiievez](https://github.com/TavoNiievez)**)



### module-phalcon5 v2.0.0: v2.0.0

Released by [![](https://avatars.githubusercontent.com/u/1073784?v=4&s=16){:height="16" width="16"} niden](https://github.com/niden) on 2022/06/03 15:20:26 / [Repository](https://github.com/Codeception/module-phalcon5)   / [Releases](https://github.com/Codeception/module-phalcon5/releases)



Supports PHP versions: 8.0, 8.1

* Use of Codeception v5+
* Use of Phalcon 5.0.0RC1+
* Corrected namespaces
* Cosmetic changes


### module-sequence 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/31 05:48:59 / [Repository](https://github.com/Codeception/module-sequence)   / [Releases](https://github.com/Codeception/module-sequence/releases)



* Support for Codeception 5


### module-queue 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/30 06:22:13 / [Repository](https://github.com/Codeception/module-queue)   / [Releases](https://github.com/Codeception/module-queue/releases)



* Support Codeception 5


### module-queue 2.1.0: 2.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/30 06:18:31 / [Repository](https://github.com/Codeception/module-queue)   / [Releases](https://github.com/Codeception/module-queue/releases)



* Declared more types in method signatures


### module-symfony 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2022/05/27 22:41:40 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed
* Symfony 6.0 support: Session Assertions by **[semaz](https://github.com/semaz)** in https://github.com/Codeception/module-symfony/pull/157 and **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/pull/158
* Symfony 6.0 Support: Form Assertions by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/pull/158

**Full Changelog**: https://github.com/Codeception/module-symfony/compare/3.0.0...3.1.0


### module-mongodb 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/27 06:42:29 / [Repository](https://github.com/Codeception/module-mongodb)   / [Releases](https://github.com/Codeception/module-mongodb/releases)



* Support Codeception 5


### module-memcache 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/27 05:49:34 / [Repository](https://github.com/Codeception/module-memcache)   / [Releases](https://github.com/Codeception/module-memcache/releases)



* Support for Codeception 5
* Use mixed type in method signatures


### module-memcache 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/27 05:40:50 / [Repository](https://github.com/Codeception/module-memcache)   / [Releases](https://github.com/Codeception/module-memcache/releases)



* Specified types in more method signatures


### module-ftp 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/26 05:55:16 / [Repository](https://github.com/Codeception/module-ftp)   / [Releases](https://github.com/Codeception/module-ftp/releases)



* Support Codeception 5


### module-ftp 2.0.3: 2.0.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/26 05:52:13 / [Repository](https://github.com/Codeception/module-ftp)   / [Releases](https://github.com/Codeception/module-ftp/releases)



* Specified parameter types for more methods


### module-ftp 2.0.2: 2.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/26 05:43:35 / [Repository](https://github.com/Codeception/module-ftp)   / [Releases](https://github.com/Codeception/module-ftp/releases)



* Fixed return types of `grabFileSize` and `grabFileModified`
* `$contents` parameter of `writeToFile` must be string.
* Added types to signatures were possible.
* Fixed assignment to `$this->filePath`


### module-apc 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/26 04:56:29 / [Repository](https://github.com/Codeception/module-apc)   / [Releases](https://github.com/Codeception/module-apc/releases)



* Support for Codeception 5
* Removed support for APC extension
* Stricter types


### module-phpbrowser 1.0.3: 1.0.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/21 13:52:31 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)



* Updated dependencies


### module-phpbrowser 2.0.3: 2.0.3

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/05/21 13:49:33 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)



* Updated dependencies


### module-laravel 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/04/20 10:13:08 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



* Support for Codeception 5
* Only Laravel 8 is supported


### lib-innerbrowser 3.1.2: 3.1.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/04/09 08:51:34 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Removed dontSeeCheckboxIsChecked parameter type declaration to permit arrays
* Fixed formatting of Crawler and CrawlerNot constraint failure messages


### module-webdriver 3.1.1: 3.1.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/04/09 08:33:11 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Removed dontSeeCheckboxIsChecked parameter type declaration to permit arrays


### lib-web 1.0.1: 1.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/04/09 08:19:47 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)



* Removed dontSeeCheckboxIsChecked parameter type declaration to permit arrays and match seeCheckboxIsChecked


### module-rest 2.0.2: 2.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/30 05:43:05 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Don't pass NULL to isBinaryData in `_failed`.


### module-lumen 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/29 18:00:52 / [Repository](https://github.com/Codeception/module-lumen)   / [Releases](https://github.com/Codeception/module-lumen/releases)



* Compatibility with Codeception 5


### module-phpbrowser 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/20 09:45:52 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)



* Support for Codeception 5


### module-amqp 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/20 09:26:33 / [Repository](https://github.com/Codeception/module-amqp)   / [Releases](https://github.com/Codeception/module-amqp/releases)



* Support for Codeception 5, thanks to **[W0rma](https://github.com/W0rma)** 


### module-symfony 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/16 08:53:07 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



* Support for Codeception 5


### module-filesystem 2.0.2: 2.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/14 18:52:49 / [Repository](https://github.com/Codeception/module-filesystem)   / [Releases](https://github.com/Codeception/module-filesystem/releases)



* Improved error handling [#19](https://github.com/Codeception/module-filesystem/issues/19) 


### module-filesystem 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/14 18:51:07 / [Repository](https://github.com/Codeception/module-filesystem)   / [Releases](https://github.com/Codeception/module-filesystem/releases)



* Support for Codeception 5


### module-webdriver 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/11 17:08:21 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Moved WebDriver constraints from codeception/codeception
* Moved code shared with lib-innerbrowser to codeception/lib-web
* Improved code style


### module-soap 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/11 16:39:18 / [Repository](https://github.com/Codeception/module-soap)   / [Releases](https://github.com/Codeception/module-soap/releases)



* Compatibility with Codeception 5
* Uses lib-xml


### module-rest 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/11 11:00:56 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Moved JSON constraints from codeception/codeception to module-rest
* XML related code shared with SOAP module was moved to codeception/lib-xml


### lib-innerbrowser 3.1.1: 3.1.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/11 10:36:11 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Fix constraint names


### lib-innerbrowser 3.1.0: 3.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/11 10:18:41 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Extracted constraints , exception and interfaces shared with module-webdriver to codeception/lib-web


### lib-xml 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/11 10:04:52 / [Repository](https://github.com/Codeception/lib-xml)   / [Releases](https://github.com/Codeception/lib-xml/releases)






### lib-web 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/11 08:38:48 / [Repository](https://github.com/Codeception/lib-web)   / [Releases](https://github.com/Codeception/lib-web/releases)






### lib-innerbrowser 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/06 10:41:21 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Raised lowest supported version of  symfony 4 components to avoid deprecation warnings on PHP 8.


### module-db 1.2.0: 1.2.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/05 19:47:19 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



* Add `skip_cleanup_if_failed` option for not cleaning up failed tests
* Null safety in destructor [#30](https://github.com/Codeception/module-db/issues/30) by **[Archanium](https://github.com/Archanium)**


### module-db 2.0.2: 2.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/05 19:36:19 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



* Add `skip_cleanup_if_failed` option for not cleaning up failed tests
* Null safety in destructor [#30](https://github.com/Codeception/module-db/issues/30) by **[Archanium](https://github.com/Archanium)**


### module-db 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/03/05 19:29:02 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



* Add `skip_cleanup_if_failed` option for not cleaning up failed tests
* Null safety in destructor [#30](https://github.com/Codeception/module-db/issues/30) by **[Archanium](https://github.com/Archanium)**


### module-redis 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/20 17:41:06 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)



* Support for Codeception 5


### module-db 1.1.1: 1.1.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/20 17:06:05 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



* Fix Sqlite primary key column detection on PHP 8.1


### module-db 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/20 17:05:36 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



* Fix Sqlite primary key column detection on PHP 8.1


### module-db 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/20 17:03:37 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



* Codeception 5 support


### module-mezzio 4.0.0: 4.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/20 16:38:14 / [Repository](https://github.com/Codeception/module-mezzio)   / [Releases](https://github.com/Codeception/module-mezzio/releases)



* Support Codeception 5


### module-rest 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/20 16:32:01 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Don't pass NULL to isBinaryData in `_failed`.


### module-webdriver 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/20 16:31:03 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Codeception 5 support


### module-laminas 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/20 15:37:34 / [Repository](https://github.com/Codeception/module-laminas)   / [Releases](https://github.com/Codeception/module-laminas/releases)



* Support for Codeception 5


### module-asserts 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/20 10:53:01 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)



* Codeception 5 support


### module-doctrine2 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/20 10:51:03 / [Repository](https://github.com/Codeception/module-doctrine2)   / [Releases](https://github.com/Codeception/module-doctrine2/releases)



* Codeception 5 support


### module-rest 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/20 10:50:18 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Codeception 5 support
* Update to min php8 ([#70](https://github.com/Codeception/module-rest/issues/70)) by **[pbojan](https://github.com/pbojan)**


### lib-innerbrowser 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/02/19 18:36:23 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Compatibility with Codeception 5


### lib-innerbrowser 2.0.2: 2.0.2

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2022/02/01 17:42:05 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



## What's Changed
* Prevent "Uncaught TypeError: explode(): Argument [#2](https://github.com/Codeception/lib-innerbrowser/issues/2) ($string) must be of type string, null given" by **[Fahl-Design](https://github.com/Fahl-Design)** in https://github.com/Codeception/lib-innerbrowser/pull/47
* Fix compatibility with symfony/dom-crawler < 5.3.0-BETA-1 by **[nrocy](https://github.com/nrocy)** in https://github.com/Codeception/lib-innerbrowser/pull/50

**Full Changelog**: https://github.com/Codeception/lib-innerbrowser/compare/2.0.1...2.0.2


### module-doctrine2 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/01/28 18:34:39 / [Repository](https://github.com/Codeception/module-doctrine2)   / [Releases](https://github.com/Codeception/module-doctrine2/releases)



* Binary strings don't break (dont)seeInRepository by **[frankverhoeven](https://github.com/frankverhoeven)**


### module-webdriver 2.0.2: 2.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/01/23 12:00:55 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Fixed TypeError in `grabTextFrom` when array is used as parameter by **[olexp](https://github.com/olexp)** 
* Changed `assertEquals` to `assertSame` is many methods by **[TavoNiievez](https://github.com/TavoNiievez)** 


### module-yii2 1.1.5: 1.1.5

Released by [![](https://avatars.githubusercontent.com/u/47294?v=4&s=16){:height="16" width="16"} samdark](https://github.com/samdark) on 2022/01/10 10:29:36 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



- [#54](https://github.com/Codeception/module-yii2/issues/54): Annotate throws with FQN (@DBX12)
- [#56](https://github.com/Codeception/module-yii2/issues/56): Move tests from codeception/yii2-tests (@DBX12)
- [#59](https://github.com/Codeception/module-yii2/issues/59): Allow installing on PHP 8.1.1 (@Krakozaber)



### module-soap 2.0.2: 2.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2022/01/06 17:03:47 / [Repository](https://github.com/Codeception/module-soap)   / [Releases](https://github.com/Codeception/module-soap/releases)



* Fixed type of client property


### module-webdriver 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/12/29 16:57:38 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Respect `performOn` with `fillField` [#80](https://github.com/Codeception/module-webdriver/issues/80) by **[mbrodala](https://github.com/mbrodala)** 
* `submitForm` considers only elements having `name` attribute [#83](https://github.com/Codeception/module-webdriver/issues/83) by **[dahaupt](https://github.com/dahaupt)** 
* Fixed type error in `wait` method [#85](https://github.com/Codeception/module-webdriver/issues/85) by **[marc-mabe](https://github.com/marc-mabe)** 
* Fixed types in method signatures and docblocks [#88](https://github.com/Codeception/module-webdriver/issues/88) by **[Naktibalda](https://github.com/Naktibalda)** 


### module-mezzio 3.0.2: 3.0.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/12/26 17:51:01 / [Repository](https://github.com/Codeception/module-mezzio)   / [Releases](https://github.com/Codeception/module-mezzio/releases)



* Added support for laminas-diactoros v2 by **[samuelnogueira](https://github.com/samuelnogueira)**


### module-lumen 2.1.0: 2.1.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/24 20:16:08 / [Repository](https://github.com/Codeception/module-lumen)   / [Releases](https://github.com/Codeception/module-lumen/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 (https://github.com/Codeception/module-lumen/pull/15)
* Update dependencies (https://github.com/Codeception/module-lumen/pull/16)
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-lumen/pull/14


### module-laravel 2.2.0: 2.2.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/24 20:11:04 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Update codebase to PHP 7.4 (https://github.com/Codeception/module-laravel/pull/36)
* Update dependencies (https://github.com/Codeception/module-laravel/pull/38)


### module-rest 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/24 14:32:30 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Update dependencies (https://github.com/Codeception/module-rest/pull/67)
* Updating docs to new default algo sha1 by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-rest/pull/66


### module-phpbrowser 2.0.2: 2.0.2

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/21 15:23:57 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)



* **Small bug fix**: Fix some types (https://github.com/Codeception/module-phpbrowser/pull/21)


### lib-innerbrowser 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/21 02:04:00 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Update dependencies (https://github.com/Codeception/lib-innerbrowser/pull/48)


### module-redis 1.4.1: 1.4.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/21 02:02:03 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)



* Update dependencies (https://github.com/Codeception/module-redis/pull/15)


### module-asserts 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/18 17:11:54 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)



## What's Changed

* Removed the use statement to not make static analysis trip over by **[Rockylars](https://github.com/Rockylars)** in https://github.com/Codeception/module-asserts/pull/19
* Update dependencies by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-asserts/pull/20


### module-ftp 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/18 15:18:57 / [Repository](https://github.com/Codeception/module-ftp)   / [Releases](https://github.com/Codeception/module-ftp/releases)



## What's Changed

* Update dependencies by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-ftp/pull/6


### module-symfony 2.1.1: 2.1.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/18 14:41:02 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed

* Update dependencies by **[ThomasLandauer](https://github.com/ThomasLandauer)** and **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-symfony/pull/149


### module-laminas 1.3.1: 1.3.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/18 14:39:53 / [Repository](https://github.com/Codeception/module-laminas)   / [Releases](https://github.com/Codeception/module-laminas/releases)



## What's Changed

* Update dependencies by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-laminas/pull/21


### module-soap 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/18 14:37:02 / [Repository](https://github.com/Codeception/module-soap)   / [Releases](https://github.com/Codeception/module-soap/releases)



## What's Changed

* Update dependencies by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-soap/pull/13


### module-phpbrowser 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/18 14:26:57 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)



* Update dependencies by **[TavoNiievez](https://github.com/TavoNiievez)** and **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-phpbrowser/pull/20


### module-mezzio 3.0.1: 3.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/18 14:26:02 / [Repository](https://github.com/Codeception/module-mezzio)   / [Releases](https://github.com/Codeception/module-mezzio/releases)



## What's Changed

* Update dependencies by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-mezzio/pull/14


### module-filesystem 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/18 14:24:07 / [Repository](https://github.com/Codeception/module-filesystem)   / [Releases](https://github.com/Codeception/module-filesystem/releases)



## What's Changed

* Update dependencies by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-filesystem/pull/15


### lib-asserts 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/17 15:50:24 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/lib-asserts/pull/9 .

**Full Changelog**: https://github.com/Codeception/lib-asserts/compare/1.13.2...2.0.0


### module-phalcon5 v1.0.1: v1.0.1

Released by [![](https://avatars.githubusercontent.com/u/1073784?v=4&s=16){:height="16" width="16"} niden](https://github.com/niden) on 2021/12/16 13:04:49 / [Repository](https://github.com/Codeception/module-phalcon5)   / [Releases](https://github.com/Codeception/module-phalcon5/releases)



Corrections for Packagist descriptions and PHP minimum version


### module-phalcon5 v1.0.0: v1.0.0

Released by [![](https://avatars.githubusercontent.com/u/1073784?v=4&s=16){:height="16" width="16"} niden](https://github.com/niden) on 2021/12/15 18:51:06 / [Repository](https://github.com/Codeception/module-phalcon5)   / [Releases](https://github.com/Codeception/module-phalcon5/releases)



Initial release of the Codeception module for Phalcon 5.


### module-redis 1.4.0: 1.4.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/12/13 06:06:22 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)



* seeInRedis displays a difference between expected value and actual value 


### module-symfony 2.1.0: 2.1.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 15:18:21 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



## What's Changed

By **[TavoNiievez](https://github.com/TavoNiievez)**:
* PHP 7.4 or higher is required.
* Support PHP 8.1
* Updated code base to PHP 7.4 ( https://github.com/Codeception/module-symfony/pull/146 )
* Fix broken links in docs ( https://github.com/Codeception/module-symfony/pull/142 )
* Encapsulate the Client ( https://github.com/Codeception/module-symfony/pull/140 )

By **[ThomasLandauer](https://github.com/ThomasLandauer)**:

* Improving error message for `public` services ( https://github.com/Codeception/module-symfony/pull/145 )
* Updating Cest file location ( https://github.com/Codeception/module-symfony/pull/144 )
* Changing `Symfony.php` -> trait ( https://github.com/Codeception/module-symfony/pull/143 )

**Full Changelog**: https://github.com/Codeception/module-symfony/compare/2.0.5...2.1.0


### module-asserts 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 15:06:26 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Support PHP 8.1
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-asserts/pull/13 and https://github.com/Codeception/module-asserts/pull/17
* Replace `Codeception\Util\Stub` with `Codeception\Stub` in tests by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-asserts/pull/11
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-asserts/pull/16

**Full Changelog**: https://github.com/Codeception/module-asserts/compare/1.3.1...2.0.0


### module-datafactory 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 15:00:26 / [Repository](https://github.com/Codeception/module-datafactory)   / [Releases](https://github.com/Codeception/module-datafactory/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Support PHP 8.1
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-datafactory/pull/9 and https://github.com/Codeception/module-datafactory/pull/14
* Documentation changes by **[DavertMik](https://github.com/DavertMik)** in https://github.com/Codeception/module-datafactory/pull/11
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-datafactory/pull/13

**Full Changelog**: https://github.com/Codeception/module-datafactory/compare/1.1.0...2.0.0


### module-mongodb 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 14:55:38 / [Repository](https://github.com/Codeception/module-mongodb)   / [Releases](https://github.com/Codeception/module-mongodb/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-mongodb/pull/7 and https://github.com/Codeception/module-mongodb/pull/11
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-mongodb/pull/10

**Full Changelog**: https://github.com/Codeception/module-mongodb/compare/1.1.1...2.0.0


### module-sequence 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 14:36:31 / [Repository](https://github.com/Codeception/module-sequence)   / [Releases](https://github.com/Codeception/module-sequence/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Support PHP 8.1
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-sequence/pull/4
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-sequence/pull/3

**Full Changelog**: https://github.com/Codeception/module-sequence/compare/1.0.1...2.0.0


### module-webdriver 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 14:34:27 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-webdriver/pull/82
* Fixed type incompatibility in Webdriver by **[grossmannmartin](https://github.com/grossmannmartin)** in https://github.com/Codeception/module-webdriver/pull/78

**Full Changelog**: https://github.com/Codeception/module-webdriver/compare/1.4.0...2.0.0


### module-redis 1.3.0: 1.3.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 14:25:54 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Support PHP 8.1
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-redis/pull/11

**Full Changelog**: https://github.com/Codeception/module-redis/compare/1.2.0...1.3.0


### module-queue 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 14:20:38 / [Repository](https://github.com/Codeception/module-queue)   / [Releases](https://github.com/Codeception/module-queue/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Support PHP 8.1
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-queue/pull/6
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-queue/pull/5

**Full Changelog**: https://github.com/Codeception/module-queue/compare/1.1.1...2.0.0


### module-memcache 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 14:17:46 / [Repository](https://github.com/Codeception/module-memcache)   / [Releases](https://github.com/Codeception/module-memcache/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Support PHP 8.1
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-memcache/pull/6
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-memcache/pull/3
* Fix status badge by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-memcache/pull/5

**Full Changelog**: https://github.com/Codeception/module-memcache/compare/1.0.1...2.0.0


### module-filesystem 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 13:37:45 / [Repository](https://github.com/Codeception/module-filesystem)   / [Releases](https://github.com/Codeception/module-filesystem/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Support PHP 8.1
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-filesystem/pull/9 and https://github.com/Codeception/module-filesystem/pull/13
* Replace `Codeception\Util\Stub` with `Codeception\Stub` in tests by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-filesystem/pull/5
* Improved tests in order to run them from `vendor/` directory by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-filesystem/pull/6
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-filesystem/pull/12

**Full Changelog**: https://github.com/Codeception/module-filesystem/compare/1.0.3...2.0.0


### module-ftp 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 13:32:34 / [Repository](https://github.com/Codeception/module-ftp)   / [Releases](https://github.com/Codeception/module-ftp/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-ftp/pull/5
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-ftp/pull/4

**Full Changelog**: https://github.com/Codeception/module-ftp/compare/1.0.2...2.0.0


### module-cli 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 06:11:12 / [Repository](https://github.com/Codeception/module-cli)   / [Releases](https://github.com/Codeception/module-cli/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Support PHP 8.1
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-cli/pull/10
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-cli/pull/9

**Full Changelog**: https://github.com/Codeception/module-cli/compare/1.1.1...2.0.0


### module-mezzio 3.0.0: 3.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 06:04:58 / [Repository](https://github.com/Codeception/module-mezzio)   / [Releases](https://github.com/Codeception/module-mezzio/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Support PHP 8.1
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-mezzio/pull/9 and https://github.com/Codeception/module-mezzio/pull/12
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-mezzio/pull/11

**Full Changelog**: https://github.com/Codeception/module-mezzio/compare/2.0.2...3.0.0


### module-doctrine2 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 05:59:34 / [Repository](https://github.com/Codeception/module-doctrine2)   / [Releases](https://github.com/Codeception/module-doctrine2/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Support PHP 8.1
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-doctrine2/pull/40 and https://github.com/Codeception/module-doctrine2/pull/47
* Added phpstan by **[b1rdex](https://github.com/b1rdex)** in https://github.com/Codeception/module-doctrine2/pull/46
* Use hash to store repository mock by **[olexp](https://github.com/olexp)** in https://github.com/Codeception/module-doctrine2/pull/45 and https://github.com/Codeception/module-doctrine2/pull/48
* Better explaining `depends` by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-doctrine2/pull/23
* Adding link to `doctrine/data-fixtures` by **[ThomasLandauer](https://github.com/ThomasLandauer)** in https://github.com/Codeception/module-doctrine2/pull/39
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-doctrine2/pull/43

**Full Changelog**: https://github.com/Codeception/module-doctrine2/compare/1.1.1...2.0.0


### module-apc 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 05:51:33 / [Repository](https://github.com/Codeception/module-apc)   / [Releases](https://github.com/Codeception/module-apc/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-apc/pull/6
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-apc/pull/5

**Full Changelog**: https://github.com/Codeception/module-apc/compare/1.0.2...2.0.0


### module-amqp 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 05:47:28 / [Repository](https://github.com/Codeception/module-amqp)   / [Releases](https://github.com/Codeception/module-amqp/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-amqp/pull/12

**Full Changelog**: https://github.com/Codeception/module-amqp/compare/1.1.1...2.0.0


### module-laminas 1.3.0: 1.3.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 05:44:00 / [Repository](https://github.com/Codeception/module-laminas)   / [Releases](https://github.com/Codeception/module-laminas/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-laminas/pull/18

**Full Changelog**: https://github.com/Codeception/module-laminas/compare/1.2.1...1.3.0


### module-db 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 05:38:52 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-db/pull/26
* Replace `Codeception\Util\Stub` with `Codeception\Stub` in tests by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-db/pull/13
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-db/pull/24

**Full Changelog**: https://github.com/Codeception/module-db/compare/1.1.0...2.0.0


### module-soap 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 05:35:42 / [Repository](https://github.com/Codeception/module-soap)   / [Releases](https://github.com/Codeception/module-soap/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-soap/pull/8 and https://github.com/Codeception/module-soap/pull/12
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-soap/pull/11

**Full Changelog**: https://github.com/Codeception/module-soap/compare/1.0.1...2.0.0


### module-rest 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 05:27:57 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-rest/pull/57 and https://github.com/Codeception/module-rest/pull/65

**Full Changelog**: https://github.com/Codeception/module-rest/compare/1.4.2...2.0.0


### module-phpbrowser 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 05:24:45 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/module-phpbrowser/pull/12 and https://github.com/Codeception/module-phpbrowser/pull/17
* Cast uri to string by **[Naktibalda](https://github.com/Naktibalda)** in https://github.com/Codeception/module-phpbrowser/pull/14
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/module-phpbrowser/pull/16

**Full Changelog**: https://github.com/Codeception/module-phpbrowser/compare/1.0.2...2.0.0


### lib-innerbrowser 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/12/07 05:16:00 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



## What's Changed

* PHP 7.4 or higher is required.
* Updated code base to PHP 7.4 by **[TavoNiievez](https://github.com/TavoNiievez)** in https://github.com/Codeception/lib-innerbrowser/pull/45
* The changelog has been added to the Readme file, by **[Arhell](https://github.com/Arhell)** in https://github.com/Codeception/lib-innerbrowser/pull/43

**Full Changelog**: https://github.com/Codeception/lib-innerbrowser/compare/1.5.0...2.0.0


### module-yii2 1.1.4: 1.1.4

Released by [![](https://avatars.githubusercontent.com/u/47294?v=4&s=16){:height="16" width="16"} samdark](https://github.com/samdark) on 2021/11/26 05:58:14 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



- Allow PHP 8.1 (@saatsazov)


### module-rest 1.4.2: Added JSON check to `AsJson`

Released by [![](https://avatars.githubusercontent.com/u/220264?v=4&s=16){:height="16" width="16"} DavertMik](https://github.com/DavertMik) on 2021/11/18 19:12:32 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



Added `seeResponseIsJson()` to `send*AsJson` actions


### module-rest 1.4.1: AsJson Step Decorator

Released by [![](https://avatars.githubusercontent.com/u/220264?v=4&s=16){:height="16" width="16"} DavertMik](https://github.com/DavertMik) on 2021/11/17 12:52:07 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



Step descorator `AsJson` was introduced to simplify sending and parsing JSON requests and responses.
Add it to suite configuration:

```yaml
actor: ApiTester
step_decorators:
    - \Codeception\Step\AsJson
```
or if you use API template:
```yaml
suites:
    api:
        actor: ApiTester
        step_decorators:
            - \Codeception\Step\AsJson
```
Rebuild actions:

```
./vendor/bin/codecept build
```

And you get new actions:

* `sendPostAsJson`
* `sendGetAsJson`

... basically all `send*` methods will receive `AsJson` pair which sends request in JSON and returns parsed response:

```php
<?php
$user = $I->sendPostAsJson('user', ['id' => 1]);
codecept_debug($user['id'])
$I->assertEquals(1, $user['id'])
```


### module-rest 1.4.0: return response on send* actions

Released by [![](https://avatars.githubusercontent.com/u/220264?v=4&s=16){:height="16" width="16"} DavertMik](https://github.com/DavertMik) on 2021/11/17 10:52:08 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



send* actions were updated to return a response:

```php
$response = $I->sendGet('/users');
$response = $I->sendPost('/users', ['name' => 'jon']);
$response = $I->sendPut('/users/1', ['name' => 'jon']);
$response = $I->sendPatch('/users/1', ['name' => 'jon']);
$response = $I->sendDelete('/users/1');
$response = $I->send('PATCH','/users/1', ['name' => 'jon']);
```


### module-laminas 1.2.1: 1.2.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/10/19 17:56:16 / [Repository](https://github.com/Codeception/module-laminas)   / [Releases](https://github.com/Codeception/module-laminas/releases)



Fix incorrect type hint ([#19](https://github.com/Codeception/module-laminas/issues/19)) by **[olexp](https://github.com/olexp)** and **[TavoNiievez](https://github.com/TavoNiievez)** .


### module-laminas 1.2.0: addFactoryToContainer

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/10/16 08:01:31 / [Repository](https://github.com/Codeception/module-laminas)   / [Releases](https://github.com/Codeception/module-laminas/releases)



* Add addFactoryToContainer method [#17](https://github.com/Codeception/module-laminas/issues/17) by **[olexp](https://github.com/olexp)** 


### module-redis 1.2.0: 1.2.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/10/08 15:41:43 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)



- The minimum version of PHP is now 7.1
- Added strict types and return types

Other minor changes:
- Add debug info to redis cleanup ([#1](https://github.com/Codeception/module-redis/issues/1)) by **[convenient](https://github.com/convenient)**
- Add changelog to `README` file ([#10](https://github.com/Codeception/module-redis/issues/10)) by **[Arhell](https://github.com/Arhell)**


### module-rest 1.3.2: 1.3.2

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/10/08 09:37:07 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Preserve zero fraction when encoding json [#63](https://github.com/Codeception/module-rest/issues/63) by **[RusiPapazov](https://github.com/RusiPapazov)**


### module-laminas 1.1.0: 1.1.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/10/06 00:34:16 / [Repository](https://github.com/Codeception/module-laminas)   / [Releases](https://github.com/Codeception/module-laminas/releases)



- Support for PHP versions lower than 7.3 is removed.
- Code standards updated to PHP 7.3 by **[TavoNiievez](https://github.com/TavoNiievez)** .
- Remove dependency on laminas/laminas-console ([#13](https://github.com/Codeception/module-laminas/issues/13)) by **[javabudd](https://github.com/javabudd)** .
- Various documentation improvements by **[Naktibalda](https://github.com/Naktibalda)** and **[Arhell](https://github.com/Arhell)** .


### module-laravel 2.1.0: 2.1.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/09/10 05:09:10 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



New methods:

- `amActingAs`
- `assertAuthenticatedAs`
- `assertCredentials`
- `assertInvalidCredentials`
- `dontSeeInSession`
- `dontSeeSessionHasValues`
- `enableMiddleware`
- `flushSession`
- `haveInSession`
- `seedDatabase`

Non-logical changes:

- added missing docs and fixed broken links.

This release includes a general refactoring of the code ([#30](https://github.com/Codeception/module-laravel/issues/30)) that makes it easier to navigate and read, especially using an IDE.

See the full list of changes [here](https://github.com/Codeception/module-laravel/milestone/3). 


### module-amqp 1.1.1: seeMessageInQueueContainsText acks message

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/09/05 07:47:08 / [Repository](https://github.com/Codeception/module-amqp)   / [Releases](https://github.com/Codeception/module-amqp/releases)



* Stops keeping message in unacked stated, by **[renq](https://github.com/renq)** 


### module-webdriver 1.4.0: Added new methods

Released by [![](https://avatars.githubusercontent.com/u/220264?v=4&s=16){:height="16" width="16"} DavertMik](https://github.com/DavertMik) on 2021/09/02 12:08:19 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Added `type` method which types in characters into an active input.

```php
$I->type('Hello world');
```
You can emulate user input by setting a delay between key types:

```php
$I->type('Hello world', 0.1);
```

* Added `seeNumberOfTabs` assertion to check how many tabs are opened at this moment:

```php
$I->seeNumberOfTabs(2);
```


### lib-innerbrowser 1.5.1: 1.5.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/08/30 15:40:07 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



- Fix symfony/dom-crawler 5.3 deprecation ([#41](https://github.com/Codeception/lib-innerbrowser/issues/41)) by **[simonhammes](https://github.com/simonhammes)**
- Require Codeception 4.x by **[TavoNiievez](https://github.com/TavoNiievez)** 


### module-webdriver 1.3.0: Add new option webdriver_proxy

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/08/22 07:22:29 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



Add new option webdriver_proxy to tunnel requests to the remote WebDriver server


### module-webdriver 1.2.2: Documentation update

Released by [![](https://avatars.githubusercontent.com/u/220264?v=4&s=16){:height="16" width="16"} DavertMik](https://github.com/DavertMik) on 2021/08/19 11:16:42 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)






### module-laravel 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/08/02 15:51:15 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



- fix: uploaded files should have test flag set to true ([#26](https://github.com/Codeception/module-laravel/issues/26)) by **[fkupper](https://github.com/fkupper)**
- remove return type of callArtisan ([#25](https://github.com/Codeception/module-laravel/issues/25)) by **[fkupper](https://github.com/fkupper)**
- add link to changelog in readme ([#24](https://github.com/Codeception/module-laravel/issues/24)) by **[Arhell](https://github.com/Arhell)** 


### module-symfony 2.0.5: 2.0.5

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/07/07 01:17:57 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



Added assertions for Symfony Mime component ([#139](https://github.com/Codeception/module-symfony/issues/139)):

- `assertEmailAddressContains`
- `assertEmailAttachmentCount`
- `assertEmailHasHeader`
- `assertEmailHeaderNotSame`
- `assertEmailHeaderSame`
- `assertEmailHtmlBodyContains`
- `assertEmailHtmlBodyNotContains`
- `assertEmailNotHasHeader`
- `assertEmailTextBodyContains`
- `assertEmailTextBodyNotContains`


### module-symfony 2.0.4: 2.0.4

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/06/07 06:16:58 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



- New method: `$I->goToLogoutPath();`
- `$I->logout();` is now an alias for `$I->logoutProgrammatically();`

- Added changelog link to readme.md ([#136](https://github.com/Codeception/module-symfony/issues/136)) by **[Arhell](https://github.com/Arhell)**




### module-symfony 2.0.3: 2.0.3

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/06/01 01:51:37 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



- Added Symfony 5.3 compatibility ([#133](https://github.com/Codeception/module-symfony/issues/133)).
- Added new method:  `$I->seeRequestTimeIsLessThan()` ([#132](https://github.com/Codeception/module-symfony/issues/132)).


### module-yii2 1.1.3: 1.1.3

Released by [![](https://avatars.githubusercontent.com/u/47294?v=4&s=16){:height="16" width="16"} samdark](https://github.com/samdark) on 2021/05/24 20:06:33 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



- Add ability to specify application class in config ([#48](https://github.com/Codeception/module-yii2/issues/48))


### module-phalcon4 v1.0.7: v1.0.7

Released by [![](https://avatars.githubusercontent.com/u/3289702?v=4&s=16){:height="16" width="16"} Jeckerson](https://github.com/Jeckerson) on 2021/05/18 18:21:15 / [Repository](https://github.com/Codeception/module-phalcon4)   / [Releases](https://github.com/Codeception/module-phalcon4/releases)



Updated code base to PHP 7.2 ([#14](https://github.com/Codeception/module-phalcon4/issues/14)):
- Added strict types
- Added return types
- Added some type hints
- Removed unnecessary qualifiers
- sha1 by default instead of md5.


### module-lumen 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/04/29 14:24:58 / [Repository](https://github.com/Codeception/module-lumen)   / [Releases](https://github.com/Codeception/module-lumen/releases)



**Fix** Factory compatibility issue with Lumen < 7 ([#12](https://github.com/Codeception/module-lumen/issues/12)) by  **[ibpavlov](https://github.com/ibpavlov)**.



### module-webdriver 1.2.1: Documentation update

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/04/23 17:31:52 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)






### module-rest 1.3.1: DELETE  method sends request body

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/04/23 09:02:05 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



Revert change implemented in 1.3.0


### lib-innerbrowser 1.5.0: Hidden field, delete requests, code quality

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/04/23 07:01:58 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Submit value of hidden field if checkbox is unchecked and matching hidden field exists [#36](https://github.com/Codeception/lib-innerbrowser/issues/36)
* Send request body in DELETE requests (partially reverts change made in 1.4.2) [#38](https://github.com/Codeception/lib-innerbrowser/issues/38)
* Improved code quality [#37](https://github.com/Codeception/lib-innerbrowser/issues/37)


### module-symfony 2.0.2: 2.0.2

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/04/16 13:39:49 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



Logical changes by **[mrsombre](https://github.com/mrsombre)** : 
- Fix Doctrine Connection service alias ([#129](https://github.com/Codeception/module-symfony/issues/129))

Documentation changes by **[ThomasLandauer](https://github.com/ThomasLandauer)** :
- `submitSymfonyForm()`: Mentioning `name` attribute ([#128](https://github.com/Codeception/module-symfony/issues/128))


### module-phalcon4 v1.0.6: v1.0.6

Released by [![](https://avatars.githubusercontent.com/u/3289702?v=4&s=16){:height="16" width="16"} Jeckerson](https://github.com/Jeckerson) on 2021/04/13 21:30:04 / [Repository](https://github.com/Codeception/module-phalcon4)   / [Releases](https://github.com/Codeception/module-phalcon4/releases)



* Fixed Request service redefinition ([#7](https://github.com/Codeception/module-phalcon4/issues/7))


### module-rest 1.3.0: 1.3.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/04/08 08:28:48 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Add generic send method taking HTTP method as parameter
* Don't send request body with DELETE and OPTIONS requests
* Validate url and params parameters of all send methods
* Document that sendPost, sendPut, sendPatch methods accept string and JsonSerializable as params too
* Other documentation improvements


### lib-innerbrowser 1.4.2: Don't set request body for DELETE and OPTIONS requests

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/04/06 05:29:20 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)






### module-redis 1.1.0: Allow more parameters to be sent to Predis Client

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/03/31 16:04:36 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)



See [#6](https://github.com/Codeception/module-redis/issues/6)


### module-symfony 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/03/28 15:48:38 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



Minor changes in documentation by **[ThomasLandauer](https://github.com/ThomasLandauer)** :
- Added info from the '*[Codeception for Symfony](https://codeception.com/for/symfony)*' page ([#98](https://github.com/Codeception/module-symfony/issues/98))
- Explaining the `stopFollowingRedirects()` restriction for email ([#118](https://github.com/Codeception/module-symfony/issues/118))
- Added 'See also' in related email functions ([#122](https://github.com/Codeception/module-symfony/issues/122))
- Standardize `"@example.com"` as domain in documentation ([#124](https://github.com/Codeception/module-symfony/issues/124))
- Mentioning Symfony Mailer requirement ([#126](https://github.com/Codeception/module-symfony/issues/126))
- Changing Fail message for Symfony Mailer ([#127](https://github.com/Codeception/module-symfony/issues/127))



### module-amqp 1.1.0: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/03/21 15:29:11 / [Repository](https://github.com/Codeception/module-amqp)   / [Releases](https://github.com/Codeception/module-amqp/releases)



* Support PHP 8.0
* Support php-amqplib v3


### module-datafactory 1.1.0: Added Custom Store

Released by [![](https://avatars.githubusercontent.com/u/220264?v=4&s=16){:height="16" width="16"} DavertMik](https://github.com/DavertMik) on 2021/03/16 19:42:52 / [Repository](https://github.com/Codeception/module-datafactory)   / [Releases](https://github.com/Codeception/module-datafactory/releases)



Custom Store can be used for Data Factory. See [#2](https://github.com/Codeception/module-datafactory/issues/2) 


### lib-innerbrowser 1.4.1: Fix grabTextFrom TypeError

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/03/02 08:03:49 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Fix Type Error on PHP 8 when array is passed to grabTextFrom[#30](https://github.com/Codeception/lib-innerbrowser/issues/30) 


### module-rest 1.2.8: 

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/03/02 06:51:05 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



Append query params to URL for HEAD requests


### module-symfony 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/02/12 22:31:22 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



* **New:**
  * Added Twig assertions: [`seeCurrentTemplateIs`](https://codeception.com/docs/modules/Symfony#seeCurrentTemplateIs), [`seeRenderedTemplate`](https://codeception.com/docs/modules/Symfony#seeRenderedTemplate) and [`dontSeeRenderedTemplate`](https://codeception.com/docs/modules/Symfony#dontSeeRenderedTemplate).
  * The [`grabSentEmails`](https://codeception.com/docs/modules/Symfony#grabSentEmails) and [`grabLastSentEmail`](https://codeception.com/docs/modules/Symfony#grabLastSentEmail) functions were added.
  * Added [`SeeOrphanEvent`](https://codeception.com/docs/modules/Symfony#seeOrphanEvent) and [`dontSeeOrphanEvent`](https://codeception.com/docs/modules/Symfony#dontSeeOrphanEvent) assertions.
  * The `$url` parameter is now optional in the [`seePageIsAvailable`](https://codeception.com/docs/modules/Symfony#seePageIsAvailable) assertion.
* **BC:**
  * `Symfony 3.4` support removed. `Symfony 4.4` or higher is now required.
  * Support for [`Swift Mailer`](https://symfony.com/doc/current/email.html) was dropped in favor of [`Symfony Mailer`](https://symfony.com/doc/current/mailer.html); the [`mailer`](https://github.com/Codeception/module-symfony/pull/9/files) configuration parameter was removed.

> If you are already using `Symfony 4.4` or higher it should not be necessary to make changes to your tests to update!


### module-phalcon4 v1.0.5: v1.0.5

Released by [![](https://avatars.githubusercontent.com/u/3289702?v=4&s=16){:height="16" width="16"} Jeckerson](https://github.com/Jeckerson) on 2021/02/10 22:09:30 / [Repository](https://github.com/Codeception/module-phalcon4)   / [Releases](https://github.com/Codeception/module-phalcon4/releases)



Changed
* Removed limitation of PHP 8.0 version in composer.json


### lib-innerbrowser 1.4.0: 

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/01/29 18:19:08 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Added redirect methods https://github.com/Codeception/lib-innerbrowser/pull/29


### module-lumen 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2021/01/19 05:02:29 / [Repository](https://github.com/Codeception/module-lumen)   / [Releases](https://github.com/Codeception/module-lumen/releases)



**New features:**
 - `Lumen 6`, `Lumen 7`, and `Lumen 8` compatibility.
 - Module documentation updated.
 - Added typed arguments.
 - Updated the module's code base following PHP 7.3+ standards.

**Breaking changes:**
 - Removed support for PHP versions lower than `PHP 7.3`.
 - Removed support for `Lumen 5` and lower.

> **Minor change**: Adding link to "central" parts explanation ([#4](https://github.com/Codeception/module-lumen/issues/4)) by **[ThomasLandauer](https://github.com/ThomasLandauer)**.


### module-webdriver 1.2.0: 

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/01/17 19:30:29 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



* Implemented makeElementScreenshot by **[Blaimi](https://github.com/Blaimi)** 
* Documentation improvements


### lib-innerbrowser 1.3.6: 

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/01/17 11:25:06 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Don't set request body for HEAD requests [#26](https://github.com/Codeception/lib-innerbrowser/issues/26) 



### module-phalcon 1.1.0: 

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/01/16 12:03:45 / [Repository](https://github.com/Codeception/module-phalcon)   / [Releases](https://github.com/Codeception/module-phalcon/releases)



* Added ability to use parameters defined in the service container [#3](https://github.com/Codeception/module-phalcon/issues/3)
* Fix: `$cookie->setSecure()` always as boolean [#6](https://github.com/Codeception/module-phalcon/issues/6)


### lib-innerbrowser 1.3.5: 

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2021/01/02 19:01:35 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Fixed filling of fields that are linked to form using `form` attribute https://github.com/Codeception/Codeception/issues/6022


### module-datafactory 1.0.1: PHP8 support

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/12/30 15:56:46 / [Repository](https://github.com/Codeception/module-datafactory)   / [Releases](https://github.com/Codeception/module-datafactory/releases)






### module-laravel 2.0.0: 2.0.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2020/12/29 20:52:27 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



**New features:**
 - `Laravel 6`, `Laravel 7`, and `Laravel 8` compatibility.
 - Module documentation updated.
 - Added typed arguments.
 - Updated the module's code base following PHP 7.3+ standards.

**Breaking changes:**
 - Removed support for PHP versions lower than `PHP 7.3`.
 - Removed support for `Laravel 5` and lower.
 - The `Codeception\Module\Laravel5` class was renamed to `Codeception\Module\Laravel`:
```diff
# tests/funcional.suite.yml
modules:
  enabled:
    - Asserts
-    - Laravel5:
+    - Laravel:
        environment_file: .env.testing
```
> **Minor change**: Adding link to "central" parts explanation ([#8](https://github.com/Codeception/module-laravel/issues/8)) by **[ThomasLandauer](https://github.com/ThomasLandauer)**.

If you're interested in contributing to this module and didn't know where to start, a [contribution guide](https://github.com/Codeception/module-laravel/blob/main/CONTRIBUTING.md) is now available, thanks to **[ThomasLandauer](https://github.com/ThomasLandauer)** and **[TavoNiievez](https://github.com/TavoNiievez)**.


### module-yii2 1.1.2: 1.1.2

Released by [![](https://avatars.githubusercontent.com/u/47294?v=4&s=16){:height="16" width="16"} samdark](https://github.com/samdark) on 2020/12/28 11:32:21 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



- PHP 8 support [#18](https://github.com/Codeception/module-yii2/issues/18) by **[samdark](https://github.com/samdark)**
- Fix for support `Instance::of()` in configuration [#21](https://github.com/Codeception/module-yii2/issues/21) by **[antonovsky](https://github.com/antonovsky)**
- Initialize `$_SERVER['QUERY_STRING']` to mimic normal behavior of most webservers by **[eborned](https://github.com/eborned)**


### module-cli 1.1.1: Preparation for PHPUnit 10

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/12/26 16:58:43 / [Repository](https://github.com/Codeception/module-cli)   / [Releases](https://github.com/Codeception/module-cli/releases)



Use wrapper for assertRegExp method


### module-laravel 1.1.2: 1.1.2

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2020/12/26 15:43:02 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



Update project name to `module-laravel` ([#4](https://github.com/Codeception/module-laravel/issues/4))


### module-laravel 1.1.1: 1.1.1

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2020/12/26 14:18:48 / [Repository](https://github.com/Codeception/module-laravel)   / [Releases](https://github.com/Codeception/module-laravel/releases)



Support PHP 8 *(Depends on Laravel libraries actually supporting PHP 8)* by **[Naktibalda](https://github.com/Naktibalda)** 


### module-symfony 1.6.0: 1.6.0

Released by [![](https://avatars.githubusercontent.com/u/64917965?v=4&s=16){:height="16" width="16"} TavoNiievez](https://github.com/TavoNiievez) on 2020/12/20 16:52:03 / [Repository](https://github.com/Codeception/module-symfony)   / [Releases](https://github.com/Codeception/module-symfony/releases)



* New methods by **[TavoNiievez](https://github.com/TavoNiievez)**:
  * dontSeeEventTriggered
  * seeFormErrorMessages
  * seeUserHasRoles

* Remembered authentication methods now also verify the Cookie generated ([#81](https://github.com/Codeception/module-symfony/issues/81))
* Fixed time metric when running test with `--debug` ([#77](https://github.com/Codeception/module-symfony/issues/77))

If you're interested in contributing to this module and didn't know where to start, a [contribution guide is now available](https://github.com/Codeception/module-symfony/blob/master/CONTRIBUTING.md), thanks to **[ThomasLandauer](https://github.com/ThomasLandauer)** and **[TavoNiievez](https://github.com/TavoNiievez)** ([#79](https://github.com/Codeception/module-symfony/issues/79)).

**BC:** Removed support for `PHP 7.1` and `PHP 7.2`.

> Minor changes: ([#65](https://github.com/Codeception/module-symfony/issues/65)) ([#78](https://github.com/Codeception/module-symfony/issues/78)) 



### module-db 1.1.0: 

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/12/20 13:38:20 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



Add support for IS NOT NULL in database assertions [#12](https://github.com/Codeception/module-db/issues/12) 


### module-mongodb 1.1.1: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/11/26 07:20:07 / [Repository](https://github.com/Codeception/module-mongodb)   / [Releases](https://github.com/Codeception/module-mongodb/releases)






### module-doctrine2 1.1.1: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/11/26 06:57:10 / [Repository](https://github.com/Codeception/module-doctrine2)   / [Releases](https://github.com/Codeception/module-doctrine2/releases)






### module-laminas 1.0.0: First release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/11/25 07:58:15 / [Repository](https://github.com/Codeception/module-laminas)   / [Releases](https://github.com/Codeception/module-laminas/releases)



* Renamed module-zf2 to module-laminas
* Supports PHP 8


### module-mezzio 2.0.2: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/11/25 07:15:31 / [Repository](https://github.com/Codeception/module-mezzio)   / [Releases](https://github.com/Codeception/module-mezzio/releases)






### module-redis 1.0.1: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/11/25 06:44:01 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)






### module-webdriver 1.1.4: Documentation improvements

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/11/16 07:24:08 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)






### module-cli 1.1.0: Add grabShellOutput method

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/11/16 06:27:24 / [Repository](https://github.com/Codeception/module-cli)   / [Releases](https://github.com/Codeception/module-cli/releases)






### module-doctrine2 1.1.0: 

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/11/14 20:44:32 / [Repository](https://github.com/Codeception/module-doctrine2)   / [Releases](https://github.com/Codeception/module-doctrine2/releases)



* Configurable purge mode - DELETE or TRUNCATE 
* Catch MappingException thrown by Doctrine 2.9 


### module-soap 1.0.1: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/11/07 20:10:24 / [Repository](https://github.com/Codeception/module-soap)   / [Releases](https://github.com/Codeception/module-soap/releases)






### module-rest 1.2.7: Fix deprecation error

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/11/04 17:06:31 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Replaced deprecated JsonPath data() method with getData [#37](https://github.com/Codeception/module-rest/issues/37) by **[SoftCreatR](https://github.com/SoftCreatR)**


### module-rest 1.2.6: softcreatr/jsonpath

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/11/03 07:11:13 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



*  Replace flow/jsonpath with softcreatr/jsonpath ([#35](https://github.com/Codeception/module-rest/issues/35)) 


### module-queue 1.1.1: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/31 19:08:59 / [Repository](https://github.com/Codeception/module-queue)   / [Releases](https://github.com/Codeception/module-queue/releases)






### module-sequence 1.0.1: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/31 19:03:32 / [Repository](https://github.com/Codeception/module-sequence)   / [Releases](https://github.com/Codeception/module-sequence/releases)






### module-memcache 1.0.1: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/28 13:30:19 / [Repository](https://github.com/Codeception/module-memcache)   / [Releases](https://github.com/Codeception/module-memcache/releases)






### module-lumen 1.0.1: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/28 07:48:01 / [Repository](https://github.com/Codeception/module-lumen)   / [Releases](https://github.com/Codeception/module-lumen/releases)



Depends on Lumen libraries actually supporting PHP 8


### module-laravel5 1.1.1: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/28 07:06:39 / [Repository](https://github.com/Codeception/module-laravel5)   / [Releases](https://github.com/Codeception/module-laravel5/releases)



Depends on Laravel libraries actually supporting PHP 8


### module-ftp 1.0.2: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/27 06:39:25 / [Repository](https://github.com/Codeception/module-ftp)   / [Releases](https://github.com/Codeception/module-ftp/releases)






### module-apc 1.0.2: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/26 06:16:30 / [Repository](https://github.com/Codeception/module-apc)   / [Releases](https://github.com/Codeception/module-apc/releases)






### module-webdriver 1.1.3: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/24 15:41:47 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)






### module-phpbrowser 1.0.2: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/24 15:29:51 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)






### module-rest 1.2.5: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/24 15:22:52 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)






### module-filesystem 1.0.3: PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/24 14:50:10 / [Repository](https://github.com/Codeception/module-filesystem)   / [Releases](https://github.com/Codeception/module-filesystem/releases)



* PHP 8 support
* Delete local copy of autogenerated documentation
* Use wrapper methods to avoid PHPUnit 9 deprecation messages and keep it working with PHPUnit 10


### module-db 1.0.2: PHP8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/23 18:22:43 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



* Support PHP 8 (no code changes)
* Require stable version of codeception/codeception


### module-cli 1.0.4: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/23 17:52:08 / [Repository](https://github.com/Codeception/module-cli)   / [Releases](https://github.com/Codeception/module-cli/releases)



* Support PHP 8 (no code change)
* Deleted local copy of generated documentation


### lib-innerbrowser 1.3.4: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/22 06:23:10 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



No code changes


### module-asserts 1.3.1: PHP8 support

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/21 16:49:39 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)



* Support PHP 8 (no code changes)
* Reverted docblock change to fix static analysis ([#9](https://github.com/Codeception/module-asserts/issues/9) by **[edwinkortman](https://github.com/edwinkortman)**)


### lib-asserts 1.13.2: Support PHP 8

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/21 16:27:49 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



No code changes


### lib-innerbrowser 1.3.3: 

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/11 19:05:11 / [Repository](https://github.com/Codeception/lib-innerbrowser)   / [Releases](https://github.com/Codeception/lib-innerbrowser/releases)



* Added missing http codes.
* Improved documentation of Ajax methods


### module-webdriver 1.1.2: Documentation improvements

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/11 18:55:38 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)






### module-rest 1.2.4: Documentation improvements

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/11 18:39:31 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)






### module-cli 1.0.3: Documentation improvements

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/10/11 18:35:08 / [Repository](https://github.com/Codeception/module-cli)   / [Releases](https://github.com/Codeception/module-cli/releases)






### module-rest 1.2.3: amNTLMAuthenticated supports Guzzle 7

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/09/17 13:38:02 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)






### module-asserts 1.3.0: Support for full PHPUnit public API

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/08/28 08:10:16 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)



[#7](https://github.com/Codeception/module-asserts/issues/7)  by **[TavoNiievez](https://github.com/TavoNiievez)** 


### lib-asserts 1.13.1: Fix methods broken by 1.13.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/08/28 07:50:06 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)






### lib-asserts 1.13.0: Support for full PHPUnit public API

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/08/28 07:08:53 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



[#5](https://github.com/Codeception/lib-asserts/issues/5) by **[TavoNiievez](https://github.com/TavoNiievez)** 


### module-webdriver 1.1.1: Multibyte characters are allowed in build artefact filenames

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/08/28 07:01:59 / [Repository](https://github.com/Codeception/module-webdriver)   / [Releases](https://github.com/Codeception/module-webdriver/releases)



[#17](https://github.com/Codeception/module-webdriver/issues/17) by **[takaoyuri](https://github.com/takaoyuri)** 


### module-rest 1.2.2: JsonType improvements

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/08/28 06:58:51 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)



* Support for negative values, >= and <= matchers in JsonType comparisons .
* Improved docs for Json Matchers


### module-yii2 1.1.1: 1.1.1

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/08/28 06:53:33 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



* Change default value of transaction parameter to true [#4](https://github.com/Codeception/module-yii2/issues/4) by **[SaloEater](https://github.com/SaloEater)** 
* Fix ModuleException parameters, handle undefined [#12](https://github.com/Codeception/module-yii2/issues/12) by **[smichae](https://github.com/smichae)** 
* Validation errors for haveRecord method [#10](https://github.com/Codeception/module-yii2/issues/10) by **[ianikanov](https://github.com/ianikanov)** 


### module-phalcon4 v1.0.4: v1.0.4

Released by [![](https://avatars.githubusercontent.com/u/7444246?v=4&s=16){:height="16" width="16"} ruudboon](https://github.com/ruudboon) on 2020/08/26 09:34:29 / [Repository](https://github.com/Codeception/module-phalcon4)   / [Releases](https://github.com/Codeception/module-phalcon4/releases)



Fixed
- Session To Use Session Manager 


### module-rest 1.2.1: Documentation updates

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/07/05 15:46:13 / [Repository](https://github.com/Codeception/module-rest)   / [Releases](https://github.com/Codeception/module-rest/releases)






### module-phpbrowser 1.0.1: Support Guzzle 7.x

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/07/05 15:35:51 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)






### module-asserts 1.2.1: Require lib-asserts 1.12+

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/04/20 07:28:56 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)






### module-asserts 1.2.0: New assertions

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/04/18 10:03:04 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)



Added new assertion methods:
* assertMatchesRegularExpression
* assertDoesNotMatchRegularExpression
* assertFileDoesNotExist

They were introduced in PHPUnit 9 to replace older method names, but Asserts module makes them work with older versions of PHPUnit too.


### lib-asserts 1.12.0: PHPUnit 9 Deprecations

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/04/17 18:22:35 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



Undeprecated methods deprecated in PHPUnit 9:
* assertRegExp
* assertNotRegExp
* assertFileNotExists

Introduced new methods:
* assertMatchesRegularExpression
* assertDoesNotMatchRegularExpression
* assertFileDoesNotExist

This version depends on phpunit-wrapper and works with PHPUnit 5 - 9,
codeception-5 branch can be revived when we actually have Codeception 5.


### module-mongodb 1.1.0: Cleanup: dirty

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/04/01 09:22:36 / [Repository](https://github.com/Codeception/module-mongodb)   / [Releases](https://github.com/Codeception/module-mongodb/releases)



* Added `cleanup: dirty` config option


### module-laravel5 1.1.0: Compatibility with Laravel 7

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/03/28 15:01:29 / [Repository](https://github.com/Codeception/module-laravel5)   / [Releases](https://github.com/Codeception/module-laravel5/releases)



* Different ExceptionHandlerDecorator
* haveMultiple doesn't pass $name argument to factory(), because Laravel 7 does not support it anymore.


### module-mezzio 2.0.1: 2.0.1

Released by [![](https://avatars.githubusercontent.com/u/152236?v=4&s=16){:height="16" width="16"} Slamdunk](https://github.com/Slamdunk) on 2020/03/17 11:14:58 / [Repository](https://github.com/Codeception/module-mezzio)   / [Releases](https://github.com/Codeception/module-mezzio/releases)



[Full Changelog](https://github.com/Codeception/module-mezzio/compare/2.0.0...2.0.1)

**Fixed bugs:**

- Session persistance: clean up $_SESSION between tests [\[#3](https://github.com/Codeception/module-mezzio/issues/3)](https://github.com/Codeception/module-mezzio/pull/3)


### module-mezzio 2.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/03/06 08:25:48 / [Repository](https://github.com/Codeception/module-mezzio)   / [Releases](https://github.com/Codeception/module-mezzio/releases)






### module-ftp 1.0.1: Fixed Filename cannot be empty error when SFTP key is not specified

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/02/29 14:55:56 / [Repository](https://github.com/Codeception/module-ftp)   / [Releases](https://github.com/Codeception/module-ftp/releases)






### lib-asserts 1.11.0: Support PHPUnit 9

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/02/11 10:46:55 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



This branch only works with PHPUnit 8.4 and 9 and doesn't depend on phpunit-wrapper.


### lib-asserts 1.2.0: Support PHPUnit 9.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/02/07 17:49:21 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)






### module-cli 1.0.2: Fixed dontSeeInShellOutput for older versions of PHPUnit

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/02/07 17:34:52 / [Repository](https://github.com/Codeception/module-cli)   / [Releases](https://github.com/Codeception/module-cli/releases)






### module-cli 1.0.1: Compatibility with PHPUnit 9

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/02/07 17:11:44 / [Repository](https://github.com/Codeception/module-cli)   / [Releases](https://github.com/Codeception/module-cli/releases)



Use assertStringNotContainsString instead of assertNotContains in dontSeeInShellOutput


### module-yii2 1.1.0: Module implements Codeception's MultiSession

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/02/01 19:26:08 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)



[#3](https://github.com/Codeception/module-yii2/issues/3) by **[mytskine](https://github.com/mytskine)** 


### module-zf2 1.0.3: 

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/01/29 15:19:36 / [Repository](https://github.com/Codeception/module-zf2)   / [Releases](https://github.com/Codeception/module-zf2/releases)



* Use doctrine entitymanager from config
* Add persisted services before bootstrap


### module-queue 1.1.0: Implemented driver for Pheanstalk 4 

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/01/28 13:23:15 / [Repository](https://github.com/Codeception/module-queue)   / [Releases](https://github.com/Codeception/module-queue/releases)






### module-zf2 1.0.2: Empty request content can't be null

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/01/23 17:55:51 / [Repository](https://github.com/Codeception/module-zf2)   / [Releases](https://github.com/Codeception/module-zf2/releases)



[#2](https://github.com/Codeception/module-zf2/issues/2) 


### module-zf2 1.0.1: Add Server parameters to ZendRequest

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/01/22 15:14:48 / [Repository](https://github.com/Codeception/module-zf2)   / [Releases](https://github.com/Codeception/module-zf2/releases)






### module-apc 1.0.1: Removed requirement for ext-apc from composer.json

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2020/01/21 07:45:14 / [Repository](https://github.com/Codeception/module-apc)   / [Releases](https://github.com/Codeception/module-apc/releases)






### module-phalcon4 1.0.3: v1.0.3

Released by [![](https://avatars.githubusercontent.com/u/7444246?v=4&s=16){:height="16" width="16"} ruudboon](https://github.com/ruudboon) on 2020/01/11 17:02:24 / [Repository](https://github.com/Codeception/module-phalcon4)   / [Releases](https://github.com/Codeception/module-phalcon4/releases)



Fixed
- Dependencies


### module-phalcon4 1.0.2: v1.0.2

Released by [![](https://avatars.githubusercontent.com/u/7444246?v=4&s=16){:height="16" width="16"} ruudboon](https://github.com/ruudboon) on 2020/01/07 12:32:16 / [Repository](https://github.com/Codeception/module-phalcon4)   / [Releases](https://github.com/Codeception/module-phalcon4/releases)



Fixed
- Replacing service in DI from functional test not working


### module-phalcon4 1.0.1: v1.0.1

Released by [![](https://avatars.githubusercontent.com/u/7444246?v=4&s=16){:height="16" width="16"} ruudboon](https://github.com/ruudboon) on 2020/01/06 11:26:42 / [Repository](https://github.com/Codeception/module-phalcon4)   / [Releases](https://github.com/Codeception/module-phalcon4/releases)



Removed composer.lock
Updated dependencies
Updated SQL schema
Updated DocBlocks


### module-phalcon4 1.0.0: v1.0.0

Released by [![](https://avatars.githubusercontent.com/u/7444246?v=4&s=16){:height="16" width="16"} ruudboon](https://github.com/ruudboon) on 2020/01/06 09:32:56 / [Repository](https://github.com/Codeception/module-phalcon4)   / [Releases](https://github.com/Codeception/module-phalcon4/releases)



Initial release of the Codeception module for Phalcon 4.


### module-db 1.0.1: Mysql: use single quotes for string value in getPrimaryKey

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/12/08 18:03:36 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)



Fixes some compatibility issue with MariaDB https://github.com/Codeception/Codeception/issues/5778


### module-filesystem 1.0.2: Support symfony/finder 5

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/12/04 17:14:16 / [Repository](https://github.com/Codeception/module-filesystem)   / [Releases](https://github.com/Codeception/module-filesystem/releases)






### lib-asserts 1.10.1: rerelease

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/11/23 21:14:50 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)






### lib-asserts 1.10.0: Dropped dependency on phpunit-wrapper

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/11/23 20:28:22 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)



Requires PHPUnit 8.4,  so this version can only be used on PHP 7.2+ and it is required by Codeception 5


### module-doctrine2 1.0.1: Updated documentation

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/11/13 17:34:35 / [Repository](https://github.com/Codeception/module-doctrine2)   / [Releases](https://github.com/Codeception/module-doctrine2/releases)






### module-asserts 1.1.1: Documented that stringEnds functions were added in 1.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/11/13 17:33:39 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)






### lib-asserts 1.1.1: Documented that stringEnds functions were added in 1.1.0

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/11/13 17:29:36 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)






### module-asserts 1.1.0: Add assertStringEndsWith and assertStringEndsNotWith

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/11/12 16:47:30 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)






### lib-asserts 1.1.0: Added assertStringEndsWith and assertStringEndsNotWith

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/11/12 16:31:06 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)






### module-filesystem 1.0.1: Compatible with codeception/codeception releases and branches

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/11/09 20:33:00 / [Repository](https://github.com/Codeception/module-filesystem)   / [Releases](https://github.com/Codeception/module-filesystem/releases)






### module-yii2 1.0.1: Use stable versions of codeception and innerbrowser

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/25 17:33:04 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)






### module-yii2 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/19 15:29:42 / [Repository](https://github.com/Codeception/module-yii2)   / [Releases](https://github.com/Codeception/module-yii2/releases)






### module-phpbrowser 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/19 15:28:32 / [Repository](https://github.com/Codeception/module-phpbrowser)   / [Releases](https://github.com/Codeception/module-phpbrowser/releases)






### module-lumen 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/19 15:27:37 / [Repository](https://github.com/Codeception/module-lumen)   / [Releases](https://github.com/Codeception/module-lumen/releases)






### module-laravel5 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/19 15:27:22 / [Repository](https://github.com/Codeception/module-laravel5)   / [Releases](https://github.com/Codeception/module-laravel5/releases)






### module-doctrine2 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/19 15:27:12 / [Repository](https://github.com/Codeception/module-doctrine2)   / [Releases](https://github.com/Codeception/module-doctrine2/releases)






### module-db 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/19 15:27:01 / [Repository](https://github.com/Codeception/module-db)   / [Releases](https://github.com/Codeception/module-db/releases)






### module-phalcon 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/19 15:02:04 / [Repository](https://github.com/Codeception/module-phalcon)   / [Releases](https://github.com/Codeception/module-phalcon/releases)



* Extracted module-phalcon from codeception/codeception 3.1.2
* Use columnMap by retrieving record id if needed


### module-zf2 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:24:38 / [Repository](https://github.com/Codeception/module-zf2)   / [Releases](https://github.com/Codeception/module-zf2/releases)






### module-sequence 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:24:11 / [Repository](https://github.com/Codeception/module-sequence)   / [Releases](https://github.com/Codeception/module-sequence/releases)






### module-soap 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:23:56 / [Repository](https://github.com/Codeception/module-soap)   / [Releases](https://github.com/Codeception/module-soap/releases)






### module-redis 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:23:43 / [Repository](https://github.com/Codeception/module-redis)   / [Releases](https://github.com/Codeception/module-redis/releases)






### module-queue 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:23:32 / [Repository](https://github.com/Codeception/module-queue)   / [Releases](https://github.com/Codeception/module-queue/releases)






### module-mongodb 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:21:41 / [Repository](https://github.com/Codeception/module-mongodb)   / [Releases](https://github.com/Codeception/module-mongodb/releases)






### module-memcache 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:21:22 / [Repository](https://github.com/Codeception/module-memcache)   / [Releases](https://github.com/Codeception/module-memcache/releases)






### module-filesystem 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:21:11 / [Repository](https://github.com/Codeception/module-filesystem)   / [Releases](https://github.com/Codeception/module-filesystem/releases)






### module-ftp 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:20:59 / [Repository](https://github.com/Codeception/module-ftp)   / [Releases](https://github.com/Codeception/module-ftp/releases)






### module-datafactory 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:07:51 / [Repository](https://github.com/Codeception/module-datafactory)   / [Releases](https://github.com/Codeception/module-datafactory/releases)






### module-cli 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:07:08 / [Repository](https://github.com/Codeception/module-cli)   / [Releases](https://github.com/Codeception/module-cli/releases)






### module-asserts 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:06:52 / [Repository](https://github.com/Codeception/module-asserts)   / [Releases](https://github.com/Codeception/module-asserts/releases)






### module-apc 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:06:05 / [Repository](https://github.com/Codeception/module-apc)   / [Releases](https://github.com/Codeception/module-apc/releases)






### module-amqp 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/10/18 11:05:50 / [Repository](https://github.com/Codeception/module-amqp)   / [Releases](https://github.com/Codeception/module-amqp/releases)






### lib-asserts 1.0.0: Initial release

Released by [![](https://avatars.githubusercontent.com/u/395992?v=4&s=16){:height="16" width="16"} Naktibalda](https://github.com/Naktibalda) on 2019/09/16 20:06:26 / [Repository](https://github.com/Codeception/lib-asserts)   / [Releases](https://github.com/Codeception/lib-asserts/releases)





