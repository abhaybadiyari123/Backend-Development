$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$outputPath = Join-Path $repoRoot 'assets\readme-data.js'

function Get-DirectoryTree {
    param(
        [string]$TargetDir,
        [string]$Prefix = '',
        [int]$MaxDepth = 3,
        [int]$CurrentDepth = 0
    )

    if (-not (Test-Path $TargetDir)) { return @() }
    if ($CurrentDepth -ge $MaxDepth) { return @() }

    $ignored = @('node_modules', '.git', '__pycache__', '.venv', 'venv', 'dist', 'build', '.DS_Store')
    $entries = Get-ChildItem -LiteralPath $TargetDir -Force |
        Where-Object { $ignored -notcontains $_.Name } |
        Sort-Object @{Expression = { -not $_.PSIsContainer }}, Name

    $lines = @()
    for ($i = 0; $i -lt $entries.Count; $i++) {
        $item = $entries[$i]
        $isLast = ($i -eq ($entries.Count - 1))
        $connector = if ($isLast) { '└── ' } else { '├── ' }
        $childPrefix = if ($isLast) { '    ' } else { '│   ' }

        if ($item.PSIsContainer) {
            $lines += "$Prefix$connector$($item.Name)/"
            $lines += Get-DirectoryTree -TargetDir $item.FullName -Prefix "$Prefix$childPrefix" -MaxDepth $MaxDepth -CurrentDepth ($CurrentDepth + 1)
        } else {
            $lines += "$Prefix$connector$($item.Name)"
        }
    }
    return $lines
}

function Read-Utf8Text {
    param([string]$RelativePath)
    $fullPath = Join-Path $repoRoot $RelativePath
    if (Test-Path -LiteralPath $fullPath) {
        return [System.IO.File]::ReadAllText($fullPath, [System.Text.Encoding]::UTF8)
    }
    return ''
}

$catalog = @(
    # Overviews
    @{
        id = 'root-readme'
        title = 'Backend-Development – Course Syllabus & Index'
        category = 'Overview'
        badge = 'Course Index'
        folder = ''
        readmePath = 'README.md'
        description = 'Complete overview and index of all Backend Development coursework covering HTML5, CSS3, ES6+, Node.js, Express, MongoDB, PostgreSQL, FastAPI, and Django.'
        tags = @('HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'FastAPI', 'Django', 'MongoDB', 'PostgreSQL')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'lab-readme'
        title = 'Lab Overview & Curriculum'
        category = 'Overview'
        badge = 'Lab Index'
        folder = 'Lab'
        readmePath = 'Lab/README.md'
        description = 'Curriculum table, core technologies, and key learnings across all 8 practical lab experiments from HTML5 basics to Django MVT.'
        tags = @('Lab Curriculum', 'HTML5', 'CSS3', 'ES6+', 'Express', 'MongoDB', 'Django')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'theory-readme'
        title = 'Theory Overview & Curriculum'
        category = 'Overview'
        badge = 'Theory Index'
        folder = 'Theory'
        readmePath = 'Theory/README.md'
        description = 'Structured summary of all 12 theory lectures covering REST APIs, state management, database normalization, ORMs/ODMs, and backend architectures.'
        tags = @('Theory Curriculum', 'Express', 'FastAPI', 'Django', 'SQL', 'SQLAlchemy', 'Mongoose')
        liveDemo = ''
        extraDemos = @()
    },

    # Lab Work
    @{
        id = 'exp-1'
        title = 'Experiment 1 – HTML5 Basics'
        category = 'Lab Work'
        badge = 'Lab 01'
        folder = 'Lab/Experiment 1'
        readmePath = 'Lab/Experiment 1/README.md'
        description = 'Semantic HTML5 structure (header, nav, main, article, aside, footer), contact form validation, native audio/video, and HTML5 canvas.'
        tags = @('HTML5', 'Semantic Tags', 'Forms', 'Audio/Video', 'Canvas')
        liveDemo = 'Lab/Experiment 1/index.html'
        extraDemos = @()
    },
    @{
        id = 'exp-2'
        title = 'Experiment 2 – Cascading Style Sheets (CSS3)'
        category = 'Lab Work'
        badge = 'Lab 02'
        folder = 'Lab/Experiment 2'
        readmePath = 'Lab/Experiment 2/README.md'
        description = 'Inline, internal, and external CSS, selector specificity, CSS Box Model, Flexbox, CSS Grid, responsive media queries, and keyframe animations.'
        tags = @('CSS3', 'Flexbox', 'CSS Grid', 'Animations', 'Responsive')
        liveDemo = 'Lab/Experiment 2/index-layout.html'
        extraDemos = @(
            @{ label = 'Layout Demo'; path = 'Lab/Experiment 2/index-layout.html' },
            @{ label = 'Animations'; path = 'Lab/Experiment 2/index-animations.html' },
            @{ label = 'Selectors'; path = 'Lab/Experiment 2/index-selectors.html' },
            @{ label = 'Inline CSS'; path = 'Lab/Experiment 2/index-inline.html' },
            @{ label = 'Internal CSS'; path = 'Lab/Experiment 2/index-internal.html' },
            @{ label = 'External CSS'; path = 'Lab/Experiment 2/index-external.html' }
        )
    },
    @{
        id = 'exp-5'
        title = 'Experiment 5 – JavaScript Basics & External Scripts'
        category = 'Lab Work'
        badge = 'Lab 05'
        folder = 'Lab/Experiment 5'
        readmePath = 'Lab/Experiment 5/README.md'
        description = 'Modular JavaScript libraries, DOM manipulation, event handling, and interactive client-side calculations.'
        tags = @('JavaScript', 'DOM API', 'External Scripts', 'Events')
        liveDemo = 'Lab/Experiment 5/index.html'
        extraDemos = @()
    },
    @{
        id = 'exp-7-8'
        title = 'Experiment 7-8 – ES6 To-Do App'
        category = 'Lab Work'
        badge = 'Lab 07-08'
        folder = 'Lab/Experiment 7-8'
        readmePath = 'Lab/Experiment 7-8/README.md'
        description = 'Modern ES6 To-Do application using classes, arrow functions, template literals, and event delegation.'
        tags = @('ES6+', 'Classes', 'Event Delegation', 'DOM')
        liveDemo = 'Lab/Experiment 7-8/index.html'
        extraDemos = @()
    },
    @{
        id = 'exp-12'
        title = 'Experiment 12 – Express REST API + EJS'
        category = 'Lab Work'
        badge = 'Lab 12'
        folder = 'Lab/Experiment 12'
        readmePath = 'Lab/Experiment 12/README.md'
        description = 'Full CRUD REST API endpoints in Express.js paired with server-side EJS template rendering and custom middleware.'
        tags = @('Node.js', 'Express.js', 'EJS', 'REST API', 'CRUD')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'exp-12b'
        title = 'Experiment 12B – Sessions and Cookies'
        category = 'Lab Work'
        badge = 'Lab 12B'
        folder = 'Lab/Experiment 12B'
        readmePath = 'Lab/Experiment 12B/README.md'
        description = 'Stateful HTTP authentication and user session tracking implemented with express-session and cookie-parser.'
        tags = @('Express.js', 'express-session', 'cookie-parser', 'Auth')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'exp-13a'
        title = 'Experiment 13A – MongoDB with Mongoose'
        category = 'Lab Work'
        badge = 'Lab 13A'
        folder = 'Lab/Experiment 13A'
        readmePath = 'Lab/Experiment 13A/README.md'
        description = 'MongoDB persistence via Mongoose ODM with schema definitions, validation rules, async queries, and user authentication.'
        tags = @('MongoDB', 'Mongoose', 'Express.js', 'NoSQL')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'exp-15-v1'
        title = 'Experiment 15 V1 – Django To-Do App'
        category = 'Lab Work'
        badge = 'Lab 15'
        folder = 'Lab/Experiment 15 V1'
        readmePath = 'Lab/Experiment 15 V1/README.md'
        description = 'Full CRUD To-Do web application built with Django MVT architecture, Django ORM, SQLite, CSRF protection, and templates.'
        tags = @('Python', 'Django', 'SQLite', 'MVT', 'ORM')
        liveDemo = ''
        extraDemos = @()
    },

    # Theory Work
    @{
        id = 'lecture'
        title = 'Lecture – Express Server Basics & Progressive Tasks'
        category = 'Theory Work'
        badge = 'Lecture 01-03'
        folder = 'Theory/Lecture'
        readmePath = 'Theory/Lecture/README.md'
        description = 'Progressive Express.js server tasks covering HTTP routing, middleware chains, view templates, and lab modifications.'
        tags = @('Node.js', 'Express.js', 'Routing', 'Middleware')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'lecture-4'
        title = 'Lecture 4 – REST API Endpoints & Python Scripting'
        category = 'Theory Work'
        badge = 'Lecture 04'
        folder = 'Theory/Lecture 4'
        readmePath = 'Theory/Lecture 4/README.md'
        description = 'In-memory RESTful JSON endpoints in Express.js alongside Python API scripting exercises.'
        tags = @('Express.js', 'REST API', 'Python', 'JSON')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'lecture-5'
        title = 'Lecture 5 – FastAPI Student Management API'
        category = 'Theory Work'
        badge = 'Lecture 05'
        folder = 'Theory/Lecture 5'
        readmePath = 'Theory/Lecture 5/README.md'
        description = 'Typed REST API with FastAPI, Pydantic validation models, query parameters, HTTP status codes, and automatic OpenAPI docs.'
        tags = @('Python', 'FastAPI', 'Pydantic', 'Uvicorn', 'OpenAPI')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'lecture-6'
        title = 'Lecture 6 – State Management: Cookies, Query Strings & Sessions'
        category = 'Theory Work'
        badge = 'Lecture 06'
        folder = 'Theory/Lecture 6'
        readmePath = 'Theory/Lecture 6/README.md'
        description = 'Comparative implementation of stateless query parameters, client-side HTTP cookies, and server-side Express sessions.'
        tags = @('Express.js', 'Cookies', 'Sessions', 'Query Strings')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'lecture-7'
        title = 'Lecture 7 – Frontend Integration & Layouts (Notes App)'
        category = 'Theory Work'
        badge = 'Lecture 07'
        folder = 'Theory/Lecture 7'
        readmePath = 'Theory/Lecture 7/README.md'
        description = 'Interactive client-side Notes App UI built with HTML5, CSS3, and DOM manipulation for backend API integration.'
        tags = @('HTML5', 'CSS3', 'JavaScript', 'Notes UI')
        liveDemo = 'Theory/Lecture 7/index.html'
        extraDemos = @()
    },
    @{
        id = 'lecture-8'
        title = 'Lecture 8 – Framework Comparison: Express vs FastAPI'
        category = 'Theory Work'
        badge = 'Lecture 08'
        folder = 'Theory/Lecture 8'
        readmePath = 'Theory/Lecture 8/README.md'
        description = 'Side-by-side comparison of server-side template rendering and static asset serving in Express (EJS) vs FastAPI (Jinja2).'
        tags = @('Express.js', 'EJS', 'FastAPI', 'Jinja2', 'Comparison')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'lecture-13'
        title = 'Lecture 13 – SQL & MongoDB Integration'
        category = 'Theory Work'
        badge = 'Lecture 13'
        folder = 'Theory/Lecture 13'
        readmePath = 'Theory/Lecture 13/README.md'
        description = 'Relational SQL student management schemas compared alongside MongoDB NoSQL document collections and queries.'
        tags = @('SQL', 'MongoDB', 'Database Design', 'NoSQL')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'lecture-14'
        title = 'Lecture 14 – Database Normalization & Schema Design'
        category = 'Theory Work'
        badge = 'Lecture 14'
        folder = 'Theory/Lecture 14'
        readmePath = 'Theory/Lecture 14/README.md'
        description = 'Applying 1NF, 2NF, and 3NF normalization, foreign keys, and referential integrity in a library SQL schema.'
        tags = @('SQL', 'Normalization', '1NF/2NF/3NF', 'Schema Design')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'lecture-15'
        title = 'Lecture 15 – ORM and ODM Modeling'
        category = 'Theory Work'
        badge = 'Lecture 15'
        folder = 'Theory/Lecture 15'
        readmePath = 'Theory/Lecture 15/README.md'
        description = 'Object-Relational Mapping with SQLAlchemy vs Object-Document Modeling with Mongoose and raw SQL comparisons.'
        tags = @('SQLAlchemy', 'Mongoose', 'ORM', 'ODM')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'lecture-19'
        title = 'Lecture 19 – FastAPI with SQLAlchemy & SQLite'
        category = 'Theory Work'
        badge = 'Lecture 19'
        folder = 'Theory/Lecture 19'
        readmePath = 'Theory/Lecture 19/README.md'
        description = 'Production-structured FastAPI backend with SQLAlchemy ORM, Pydantic schemas, dependency injection, SQLite, and .env config.'
        tags = @('FastAPI', 'SQLAlchemy', 'Pydantic', 'SQLite')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'lecture-25'
        title = 'Lecture 25 – Modular Express Architecture'
        category = 'Theory Work'
        badge = 'Lecture 25'
        folder = 'Theory/Lecture 25'
        readmePath = 'Theory/Lecture 25/README.md'
        description = 'Modular Express.js project architecture separating routers, middleware pipelines, and clean application entrypoints.'
        tags = @('Node.js', 'Express.js', 'Modular Architecture')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'lecture-26'
        title = 'Lecture 26 – Django Student Management System'
        category = 'Theory Work'
        badge = 'Lecture 26'
        folder = 'Theory/Lecture 26'
        readmePath = 'Theory/Lecture 26/README.md'
        description = 'Full Django student management project with ORM migrations, templates, URL routing, and Django Admin integration.'
        tags = @('Python', 'Django', 'SQLite', 'Django Admin')
        liveDemo = ''
        extraDemos = @()
    },

    # Assignments & Exams
    @{
        id = 'assignment-2'
        title = 'Assignment 2 – PostgreSQL JSONB vs MongoDB'
        category = 'Assignments & Exams'
        badge = 'Assignment 2'
        folder = 'Assignment 2/Assignment_2_JSONB'
        readmePath = 'Assignment 2/Assignment_2_JSONB/590011786assignment2.md'
        description = 'Hybrid SQL + NoSQL catalog in PostgreSQL using JSONB operators, GIN indexing, EXPLAIN ANALYZE benchmarks, and MongoDB query comparison.'
        tags = @('PostgreSQL', 'JSONB', 'GIN Index', 'MongoDB', 'SQL')
        liveDemo = ''
        extraDemos = @()
    },
    @{
        id = 'exam-1'
        title = 'Exam 1 – Notes App (MongoDB + Express + EJS)'
        category = 'Assignments & Exams'
        badge = 'Exam 1'
        folder = 'Exam 1'
        readmePath = 'Exam 1/README.md'
        description = 'End-to-end full-stack Notes App built with Express, EJS templates, and the native MongoDB driver supporting creation, sorting, and deletion.'
        tags = @('Express.js', 'MongoDB Driver', 'EJS', 'Full-Stack')
        liveDemo = ''
        extraDemos = @()
    }
)

$itemsOut = @()
foreach ($entry in $catalog) {
    $markdown = Read-Utf8Text -RelativePath $entry.readmePath

    # Collect any additional markdown files inside the item's folder (excluding Root/Lab/Theory overviews)
    $subDocs = @()
    if ($entry.folder -ne '' -and $entry.id -notin @('lab-readme', 'theory-readme')) {
        $folderFull = Join-Path $repoRoot $entry.folder
        if (Test-Path -LiteralPath $folderFull) {
            $mdFiles = Get-ChildItem -LiteralPath $folderFull -Recurse -Filter '*.md' |
                Where-Object { $_.FullName -notmatch 'node_modules|\.git' } |
                Sort-Object FullName
            foreach ($mdFile in $mdFiles) {
                $rel = $mdFile.FullName.Substring($repoRoot.Length + 1).Replace('\', '/')
                if ($rel -ne $entry.readmePath) {
                    $subContent = [System.IO.File]::ReadAllText($mdFile.FullName, [System.Text.Encoding]::UTF8)
                    $subDocs += [ordered]@{
                        label = $rel.Substring($entry.folder.Length + 1)
                        path = $rel
                        content = $subContent
                    }
                }
            }
        }
    }

    $treeLines = @()
    if ($entry.folder -eq '') {
        $treeLines = @('Backend-Development/') + (Get-DirectoryTree -TargetDir $repoRoot -MaxDepth 2)
    } else {
        $folderName = Split-Path -Leaf $entry.folder
        $treeLines = @("$folderName/") + (Get-DirectoryTree -TargetDir (Join-Path $repoRoot $entry.folder) -MaxDepth 3)
    }

    $itemsOut += [ordered]@{
        id = $entry.id
        title = $entry.title
        category = $entry.category
        badge = $entry.badge
        folder = $entry.folder
        readmePath = $entry.readmePath
        description = $entry.description
        tags = $entry.tags
        liveDemo = $entry.liveDemo
        extraDemos = $entry.extraDemos
        markdown = $markdown
        subDocs = $subDocs
        tree = ($treeLines -join "`n")
    }
}

$payload = [ordered]@{
    repoOwner = 'abhaybadiyari123'
    repoName = 'Backend-Development'
    branch = 'main'
    studentName = 'Abhay Singh'
    studentId = '590011786'
    generatedAt = (Get-Date).ToString('yyyy-MM-dd HH:mm:ss')
    items = $itemsOut
}

$json = $payload | ConvertTo-Json -Depth 10
$jsContent = "// Auto-generated by scripts/build_site_data.ps1`nwindow.COURSEWORK_DATA = $json;`n"

$assetsDir = Split-Path -Parent $outputPath
if (-not (Test-Path $assetsDir)) {
    New-Item -ItemType Directory -Path $assetsDir -Force | Out-Null
}

[System.IO.File]::WriteAllText($outputPath, $jsContent, [System.Text.UTF8Encoding]::new($false))
Write-Host "Generated $outputPath with $($itemsOut.Count) coursework items."
