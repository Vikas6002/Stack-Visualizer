const Stack = document.getElementById("Stk");
const message = document.getElementById("Final-Ops");
const Last_Pushed = document.getElementById("Last_Pushed");
const Last_Pop = document.getElementById("Last_Pop");
const Top_Ele = document.getElementById("Top_Ele");
const t1 = document.getElementById("Stk_Size");

let stk = [];

function Push_Element() {
    const inp = document.getElementById("inp").value;
    
    if(Number(inp) >= 0 && inp != "") {
        if(stk.length < 5) {
            // Remove any previous glow from top element
            const currentTop = Stack.lastElementChild;
            if(currentTop) {
                currentTop.classList.remove('top-element-glow');
            }
            
            message.textContent = `${inp} is being pushed into the stack...`;
            stk.push(inp);
            
            // Create new element
            const box = document.createElement("div");
            box.className = "stack-element"; // Use class instead of id
            box.textContent = inp;
            
            // Add push animation
            box.classList.add('push-animation');
            Stack.appendChild(box);
            
            // Update values after animation starts
            setTimeout(() => {
                t1.value = stk.length;
                Last_Pushed.value = inp;
                Top_Ele.value = stk[stk.length - 1];
                message.textContent = `${inp} has been pushed successfully!`;
                
                // Add glow to new top element
                box.classList.add('top-element-glow');
                
                // Remove animation class
                box.classList.remove('push-animation');
            }, 400);
            
            // Clear input
            document.getElementById("inp").value = "";
        }
        else {
            // Stack overflow animation
            message.textContent = "Stack Overflow! Cannot push more elements.";
            Stack.classList.add('stack-full');
            
            // Remove overflow effect after animation
            setTimeout(() => {
                Stack.classList.remove('stack-full');
            }, 500);
        }
    }
    else {
        message.textContent = "Please enter a valid number!";
        const inputField = document.getElementById("inp");
        inputField.classList.add('bounce-reject');
        
        setTimeout(() => {
            inputField.classList.remove('bounce-reject');
        }, 500);
    }
}

function Pop_Stack() {
    if(stk.length > 0) {
        const ele = stk.pop();
        const lastElement = Stack.lastElementChild;
        
        if(lastElement) {
            message.textContent = `${ele} is being popped from the stack...`;
            
            // Remove glow effect
            lastElement.classList.remove('top-element-glow');
            
            // Add pop animation
            lastElement.classList.add('pop-animation');
            
            // Remove element after animation completes
            setTimeout(() => {
                if(lastElement.parentNode) {
                    lastElement.remove();
                }
                
                // Update values
                t1.value = stk.length;
                Last_Pop.value = ele;
                message.textContent = `${ele} has been popped successfully!`;
                
                // Update top element
                if(stk.length > 0) {
                    Top_Ele.value = stk[stk.length - 1];
                    // Add glow to new top element
                    const newTop = Stack.lastElementChild;
                    if(newTop) {
                        newTop.classList.add('top-element-glow');
                    }
                } else {
                    Top_Ele.value = "";
                    Stack.classList.add('stack-empty');
                    setTimeout(() => {
                        Stack.classList.remove('stack-empty');
                    }, 1000);
                }
            }, 600);
        }
    }
    else {
        message.textContent = "Stack Underflow! No elements to pop.";
        Stack.classList.add('stack-empty');
        
        setTimeout(() => {
            Stack.classList.remove('stack-empty');
        }, 1000);
    }
}

function Reset() {
    if(stk.length > 0) {
        message.textContent = "Resetting stack...";
        
        // Get all stack elements
        const elements = Stack.querySelectorAll('.stack-element');
        
        // Add reset animation to all elements with staggered delay
        elements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('reset-animation');
            }, index * 100); // Stagger the animations
        });
        
        // Clear everything after animations complete
        setTimeout(() => {
            stk = [];
            Stack.innerHTML = "";
            
            // Clear all input fields
            t1.value = "";
            Last_Pushed.value = "";
            Last_Pop.value = "";
            Top_Ele.value = "";
            
            message.textContent = "Stack has been reset successfully!";
            Stack.classList.remove('stack-empty', 'stack-full');
        }, 800 + (elements.length * 100));
    }
    else {
        message.textContent = "Stack is already empty!";
    }
}

// Add keyboard support
document.getElementById("inp").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        Push_Element();
    }
});

// Initialize with glow effect if there are elements
document.addEventListener('DOMContentLoaded', function() {
    const topElement = Stack.lastElementChild;
    if(topElement) {
        topElement.classList.add('top-element-glow');
    }
});