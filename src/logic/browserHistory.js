import { Stack } from "./stack";

export class BrowserHistory {
  constructor(initialPage = "Home") {
    this.backStack = new Stack();
    this.forwardStack = new Stack();
    this.currentPage = initialPage;
  }

  visit(page) {
    if (this.currentPage) {
      this.backStack.push(this.currentPage);
    }
    this.currentPage = page;
    // Clear forward stack on new visit
    this.forwardStack = new Stack();
  }

  goBack() {
    if (this.backStack.isEmpty()) return null;
    
    this.forwardStack.push(this.currentPage);
    this.currentPage = this.backStack.pop();
    return this.currentPage;
  }

  goForward() {
    if (this.forwardStack.isEmpty()) return null;
    
    this.backStack.push(this.currentPage);
    this.currentPage = this.forwardStack.pop();
    return this.currentPage;
  }
  
  getState() {
    return {
      backStack: this.backStack.getElements(),
      forwardStack: this.forwardStack.getElements(),
      currentPage: this.currentPage
    };
  }
}
