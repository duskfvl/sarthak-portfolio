Hi, my name is Sarthak, I am 14 years old and am going to 10th grade in American High School in Fremont, California. 
I studied Geometry, Algebra 2, Living Earth Science, French 2, Ethnic Studies, Health, and English in Freshman year.
My hobbies are playing video games like Minecraft and playing sports like basketball and tennis with my friends.
I do swimming for my school's Junior Varsity team.
I learned different code languages like Python, Java, R, and started integrating with AI.

# Python to AI Application Development Roadmap

## Phase 1: Python Foundations

### Module 1: Computer Systems & Python Foundations

* Understanding what a Program is
* Binary Language and how computers process information
* How code executes behind the scenes
* Introduction to Python and its applications
* Installing Python and VS Code
* Writing and executing Python programs
* Comments and documentation

---

### Module 2: Python Basics

#### Variables & Data Types

* Numbers, Strings, Booleans
* Type Casting
* Input and Output Operations

#### Operators & Expressions

* Arithmetic Operators
* Comparison Operators
* Logical Operators
* Operator Precedence

#### Error Handling

* Syntax Errors
* Runtime Errors
* Introduction to Exceptions

---

### Module 3: Conditional Statements

#### Decision Making

* if Statements
* if-else Statements
* if-elif-else Statements
* Nested Conditions
* Boolean Logic

---

### Module 4: Loops & Repetition

#### While Loops

* Counters
* Sentinel Values
* break and continue

#### For Loops

* range()
* Iterating through sequences

#### Nested Loops

* Pattern Problems
* 2D Traversal

---

### Module 5: Functions & Methods

#### Functions

* Creating Functions
* Parameters and Arguments
* Return Values
* Variable Scope

#### Built-in Functions

* len()
* type()
* input()
* print()

#### Advanced Functions

* Default Arguments
* Keyword Arguments
* Lambda Functions

---

### Module 6: Object-Oriented Programming

#### Classes & Objects

* Creating Classes
* Creating Objects
* Attributes and Methods
* **init** Constructor

#### Real-world Examples

* Student Class
* Employee Class
* Product Class

---

### Module 7: Strings

#### String Operations

* Indexing
* Slicing
* Immutability

#### Common Methods

* upper()
* lower()
* find()
* replace()
* split()
* join()

#### Formatting

* f-Strings
* format()

---

### Module 8: Lists

#### List Fundamentals

* Creating Lists
* Indexing & Slicing
* Updating Elements

#### List Methods

* append()
* remove()
* pop()
* sort()

#### Iteration

* Loops with Lists
* List Comprehensions

---

### Module 9: Dictionaries

#### Dictionary Fundamentals

* Key-Value Pairs
* Adding Data
* Updating Data
* Removing Data

#### Dictionary Methods

* keys()
* values()
* items()

#### Real-world Examples

* Student Records
* Product Catalogs
* Employee Databases

---

### Module 10: Working with Real-World Data

#### List of Dictionaries

* Storing tabular data
* Filtering records
* Searching records
* Sorting records
* Aggregations

#### Dictionary of Dictionaries

* Nested Data Structures
* Accessing Nested Values
* Updating Nested Data

#### Mini Projects

* Student Management System
* Employee Management System
* Product Inventory System

---

## Phase 2: Python Application Development

### Module 11: Building Real Applications

#### Problem Solving Approach

* Understanding Requirements
* Breaking Problems into Smaller Tasks
* Designing Program Flow

#### Mumbai Munchies Project

* Restaurant Menu Management
* Order Placement
* Cart Management
* Billing System
* Invoice Generation
* Sales Reports

#### Additional Projects

* Expense Tracker
* Library Management System
* Student Attendance Tracker

---

### Module 12: Introduction to Streamlit

#### Streamlit Fundamentals

* Installing Streamlit
* Running Streamlit Apps
* Widgets and User Inputs

#### Interactive Components

* Buttons
* Text Inputs
* Dropdowns
* Forms

#### Displaying Data

* Tables
* Charts
* Metrics

#### Deployment

* Sharing Applications Online

---

## Phase 3: AI Foundations & First AI Applications

### Module 13: Introduction to AI

#### Understanding AI

* What is Artificial Intelligence?
* What are Large Language Models?
* Understanding ChatGPT and Generative AI

#### Working with APIs

* What is an API?
* API Requests and Responses
* Connecting Python with AI Models

#### First AI Application

* Building a Simple AI Chatbot

---

### Module 14: Prompt Engineering & AI Conversations

#### Prompt Engineering

* Writing Effective Prompts
* System Prompts
* Role-based Prompting
* Few-shot Prompting

#### Conversation Memory

* Maintaining Chat History
* Context Management

#### AI Mini Projects

* Movie Recommender
* Quiz Generator
* Text Summarizer
* Email Writer

---

## Phase 4: AI Web Applications

### Module 15: Building AI Apps with Streamlit

#### AI + Streamlit Integration

* Connecting AI APIs to Web Apps
* Managing User Inputs

#### Projects

* AI Chat Application
* Blog Generator
* Resume Analyzer
* Content Generator
* AI Dashboard

#### Deployment

* Deploying AI Apps Online
* Sharing with Friends and Family

---

## Phase 5: Advanced AI Applications

### Module 16: Multimodal AI

#### Vision Models

* Understanding Image AI
* Image Analysis Basics

#### Working with Files

* Uploading Images
* Uploading Documents
* Extracting Information

#### Projects

* Image Analyzer
* Document Q&A Bot
* PDF Assistant
* AI Study Helper

---

### Module 17: Specialized AI Applications

#### Advanced Features

* Character-Based AI Chatbots
* Personal AI Assistants
* AI Code Helper

#### Real-world AI Systems

* Context Handling
* Tool Usage
* Workflow Automation

---

## Phase 6: Capstone Project

### Final AI Project

Students will design, build, test, and deploy a complete AI application from scratch.

Possible Project Ideas:

* AI Tutor
* Story Generator
* Smart To-Do Manager
* Research Assistant
* Personal Productivity Coach
* AI Interview Coach
* AI Travel Planner
* AI Learning Assistant

### Final Deliverables

* Working Application
* Source Code
* Deployment Link
* Project Presentation
* Documentation



APP BUILD

## **App 1 : Intelligent Personal Finance Manager**

**Objective**: Help users manage their personal finances by tracking expenses, setting budgets, and providing financial advice using Gemini AI.

**Description**:

Develop a Python program that functions as an **Intelligent Personal Finance Manager**. The program should:

- **Welcome the user** and provide instructions on how to exit.
- **Prompt the user** to input their financial data, such as income sources, recurring expenses, and savings goals.
- **Allow the user** to enter daily expenses, categorizing them (e.g., food, transportation, entertainment).
- **Use the Gemini AI API** to:
    - Analyze the user's spending habits.
    - Provide insights and visualizations (e.g., pie charts of expense categories).
    - Offer personalized advice on how to save money or adjust spending to meet savings goals.
- **Enable goal tracking**, reminding users of their progress towards financial objectives.
- **Allow the user** to ask questions or request specific advice (e.g., "How can I reduce my transportation costs?").
- **Continue assisting** until the user chooses to exit by typing "exit".

**Sample Input and Output**:

```
Welcome to Intelligent Personal Finance Manager! Type 'exit' to quit.

Enter your monthly income after taxes: $4000

Enter your recurring monthly expenses (type 'done' when finished):
Expense description: Rent
Amount: $1200
Expense description: Utilities
Amount: $150
Expense description: Gym Membership
Amount: $50
Expense description: done

Enter your savings goal for this month: $500

Enter your daily expenses (type 'done' when finished):
Expense description: Coffee
Category: Food
Amount: $5
Expense description: Bus Ticket
Category: Transportation
Amount: $2.5
Expense description: Lunch
Category: Food
Amount: $10
Expense description: done

Gemini AI:
- Analysis: You've spent $17.5 today, mainly on Food and Transportation.
- Advice: Consider preparing lunch at home to save up to $200 monthly.
- Savings Goal Progress: You are on track to meet your $500 savings goal.

-----

Would you like more detailed insights or advice? (yes/no): yes

Your question or request: How can I save more on transportation?

Gemini AI:
- Suggestion: Purchasing a monthly bus pass could reduce your daily transportation costs.
- Alternative: Consider biking to work if feasible, which saves money and promotes health.

Thank you for using Intelligent Personal Finance Manager! Remember, every dollar saved counts toward your goals.

```



APP 2
## Objective

Build a Python program that acts as a **Smart Travel Itinerary Architect** — helping users plan personalized, day-by-day trip itineraries using the Gemini API combined with thoughtful prompt engineering.

## Description

Develop a command-line Python application that functions as an Intelligent Travel Planner. The program should be conversational, context-aware, and produce realistic itineraries that respect the user's time, budget, and interests.

The program must:

1. **Welcome the user** and explain how to interact with the system, including how to exit (by typing `exit`).
2. **Collect trip parameters** through a guided conversation:
    - Destination (city/country)
    - Trip duration (number of days)
    - Travel dates (to factor in season/weather)
    - Total budget (and preferred currency)
    - Traveler profile (solo / couple / family with kids / group of friends)
    - Interests (e.g., history, food, adventure, nightlife, art, nature)
    - Pace preference (relaxed / balanced / packed)
    - Dietary restrictions or accessibility needs (optional)
3. **Use the Gemini API with well-crafted prompts** to:
    - Generate a **day-by-day itinerary** with morning, afternoon, and evening activities.
    - Recommend specific attractions, restaurants, and neighborhoods aligned with the traveler's interests.
    - Estimate **approximate costs per activity** and a **running total** so the user stays within budget.
    - Suggest **logical routing** so the user isn't zig-zagging across the city wastefully.
    - Flag any activities that may need **advance booking**.
4. **Support iterative refinement** — after the itinerary is generated, the user can:
    - Ask follow-up questions ("Make Day 3 more relaxed", "Replace the museum with something outdoors", "Suggest cheaper dinner options").
    - Request alternatives for any activity.
    - Ask practical travel advice ("What should I pack?", "Is it safe to use public transport at night?", "What local phrases should I know?").
5. **Maintain conversation context** so Gemini remembers earlier choices and the current state of the itinerary across turns (this is the prompt-engineering core of the assignment).
6. **Provide a final summary** when the user types `done`, including:
    - The finalized itinerary
    - Estimated total cost vs. budget
    - A short packing checklist tailored to the destination and season
7. **Continue assisting** until the user types `exit`.

---

## Sample Input and Output

```
Welcome to the AI Travel Itinerary Architect!
Type 'done' to finalize your plan, or 'exit' to quit anytime.

Where are you headed? Kyoto, Japan
How many days will you be there? 4
What are your travel dates? November 10-13
What's your total budget? 1200 USD
Who's traveling? Couple
What are you most interested in? (comma-separated): temples, local food, gardens, light hiking
Preferred pace (relaxed / balanced / packed): balanced
Any dietary restrictions or accessibility needs? Vegetarian

Generating your itinerary...

Gemini AI:
DAY 1 - Eastern Kyoto (Higashiyama)
  Morning   : Kiyomizu-dera Temple + Sannenzaka stroll  (~$5 entry)
  Afternoon : Vegetarian lunch at Shigetsu, Arashiyama (~$35)
  Evening   : Walk through Gion district, dinner at Mumokuteki Cafe (~$40)
  Day total : ~$80

DAY 2 - Arashiyama & Bamboo Grove
  Morning   : Bamboo Grove + Tenryu-ji Temple (~$7)
  ...

Running total: ~$310 / $1200 budget
Booking note: Reserve Shigetsu in advance — it's a temple-run kaiseki spot.

-----

Anything you'd like to change? (or 'done' to finalize):
> Day 3 feels too packed. Can you make it lighter and add a tea ceremony?

Gemini AI:
Updated DAY 3 - Slow Morning + Tea Culture
  Morning   : Late breakfast at % Arabica, walk along Philosopher's Path (~$15)
  Afternoon : Traditional tea ceremony at Camellia Garden (~$30, booking recommended)
  Evening   : Light dinner at Choameisui (vegetarian-friendly) (~$25)
  Day total : ~$70 (down from ~$140)

Anything else? > done

Gemini AI - Final Plan Summary:
  Total estimated cost : $1080 / $1200
  Buffer remaining     : $120 (great for souvenirs or an extra meal)
  Packing checklist    : light jacket (Nov avg 12°C), comfy walking shoes,
                         small umbrella, JR Pass, cash (many temples are cash-only)

Safe travels! Type 'exit' to close.
> exit

Thanks for planning with the AI Travel Itinerary Architect!
```

---

## Bonus Challenges (optional, for extra credit)

- Save the final itinerary to a `.txt` or `.md` file named after the destination.
- Add a `compare` command that lets the user generate two itinerary variants (e.g., "foodie focus" vs. "nature focus") side-by-side.
- Detect when a user request goes outside scope (e.g., booking flights) and politely redirect.

---

App 3 : Mumbai munchies

## **"Mumbai Munchies: The Canteen Chronicle"**

!Untitled

The canteen of Mumbai University, known as "Mumbai Munchies", is the heart of the university, beating with the laughter and conversations of students. As an aspiring Python programmer and a proud student of Mumbai University, you've decided to automate the canteen system to make the life of canteen staff easier and services faster.

Objective: Using the basics of Python programming, you will create a command-line application to manage the snack inventory of the canteen and keep track of the sales.

### **Task Details:**

1. **Snack Inventory**: Your application should allow the canteen staff to manage their inventory of snacks. Each snack will have unique attributes, such as snack ID, snack name, price, and availability (yes or no).
2. **User Interaction**: The canteen staff should be able to perform the following tasks:
    - Add a snack to the inventory.
    - Remove a snack from the inventory.
    - Update the availability of a snack.
3. **Sales Records**: The application should also keep track of the snacks sold. Staff should be able to enter the snack's ID when a sale is made and the application should update the inventory and sales record.
4. **Error Handling**: The application should handle invalid inputs and edge cases, such as selling a snack that is unavailable.

### Sample Input and Output for "Mumbai Munchies: The Canteen Chronicle"

---

### **1. Adding New Snacks**

*Staff adds "Vada Pav" and "Samosa" to the inventory.*

```
Menu:
1. Add snack
2. Remove snack
3. Update availability
4. Record sale
5. View inventory
6. View sales
7. Exit

> Enter choice: 1
> Enter snack ID: 101
> Enter snack name: Vada Pav
> Enter price: 20
✅ Vada Pav added to inventory!

> Enter choice: 1
> Enter snack ID: 102
> Enter snack name: Samosa
> Enter price: 15
✅ Samosa added to inventory!

```

---

### **2. Viewing Inventory**

*Staff checks current snacks.*

```
> Enter choice: 5
🛒 INVENTORY:
ID: 101 | Vada Pav | ₹20.0 | Available: Yes
ID: 102 | Samosa | ₹15.0 | Available: Yes

```

---

### **3. Recording a Sale**

*Staff sells a "Vada Pav".*

```
> Enter choice: 4
> Enter snack ID sold: 101
💰 Sale recorded: Vada Pav (₹20.0)

```

**Inventory Update:**

```
🛒 INVENTORY (after sale):
ID: 101 | Vada Pav | ₹20.0 | Available: No  // Auto-set to "No"
ID: 102 | Samosa | ₹15.0 | Available: Yes

```

---

### **4. Updating Availability**

*Staff restocks "Vada Pav".*

```
> Enter choice: 3
> Enter snack ID: 101
> Set availability to (yes/no): yes
🔄 Vada Pav availability updated to: Yes

```

**Inventory Update:**

```
🛒 INVENTORY:
ID: 101 | Vada Pav | ₹20.0 | Available: Yes
ID: 102 | Samosa | ₹15.0 | Available: Yes

```

---

### **5. Removing a Snack**

*Staff removes "Samosa" from inventory.*

```
> Enter choice: 2
> Enter snack ID to remove: 102
🗑️ Samosa removed from inventory!

```

**Inventory Update:**

```
🛒 INVENTORY:
ID: 101 | Vada Pav | ₹20.0 | Available: Yes  // Samosa removed

```

---

### **6. Viewing Sales Record**

*Staff checks all sales.*

```
> Enter choice: 6
📊 SALES HISTORY:
1. Vada Pav | ₹20.0 | Sold at: 2023-10-05 14:30:00

```

---

### **7. Error Handling**

*Tests edge cases.*

```
> Enter choice: 4
> Enter snack ID sold: 101
❌ Error: Vada Pav is unavailable!

> Enter choice: 4
> Enter snack ID sold: 999
❌ Error: Snack ID 999 not found!

> Enter choice: 1
> Enter snack ID: 101
❌ Error: Snack ID 101 already exists!

```

---

```python

inventory = {}
sale = []

''' sale : [{"name" : "Vadapav" , "price":254   , "time": datetime.now()},
          {"name" : "Vadapav" , "price":254   , "time": datetime.now()}
          ]'''

def add_snack(inventory):
    id = input("Enter Snack Id : ")
    name = input("Enter Snack name : ")
    price = input("Enter Price : ")
    inventory[id] = {
        "name":name,
        "price":int(price),
        "availability": True
    }
    print(f"{name} Pav added to inventory!")

menu = """
1. Add Snack
2. Remove Snack
3. Update availability
4. Record sale
5. View inventory
6. View sales
7. Exit
"""

while True:
    choice = input("Enter Choice ")
    if choice == "1":
        add_snack(inventory)
    elif choice == "2":
        remove_snack(inventory)

    # ....

    # ....

    elif choice == "7":
        print("Thankyou and Bye")
        break

    else:
        print("Invalid Choice")
```