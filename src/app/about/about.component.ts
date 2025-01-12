import { Component, HostListener, OnInit } from "@angular/core";

@Component({
  selector: "app-about",
  templateUrl: "./about.component.html",
  styleUrls: ["./about.component.less"], // Updated to reference LESS file
  standalone: false,
})
export class AboutComponent implements OnInit {
  @HostListener("window:scroll", [])
  onWindowScroll() {
    this.myFunction();
  }

  myFunction() {
    const winScroll =
      document.body.scrollTop || document.documentElement.scrollTop;
    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("myBar").style.width = scrolled + "%";
  }

  showing(i: number) {
    const x = document.getElementById("Demo" + i);
    if (x.className.indexOf("w3-show") === -1) {
      x.className += " w3-show";
    } else {
      x.className = x.className.replace(" w3-show", "");
    }
  }

  hiding(j: number) {
    for (let i = 1; i <= 4; i++) {
      const x = document.getElementById("Demo" + i);
      if (i !== j) {
        x.className = x.className.replace(" w3-show", "");
      }
    }
  }

  ngOnInit() {
    this.showLoading();
    this.initializeTimers();
  }

  showLoading(): void {
    const loadingElement = document.getElementById('loading');
    if (loadingElement) {
      setTimeout(() => {
        loadingElement.style.display = 'none';
      }, 1000);
    }
  }

  initializeTimers() {
    const timers = document.querySelectorAll(".timer");
    timers.forEach((timer) => {
      let counter = 0;
      const target = parseInt(timer.textContent, 10);
      const duration = 3000;
      const stepTime = Math.abs(Math.floor(duration / target));
      const timerInterval = setInterval(() => {
        counter++;
        timer.textContent = counter.toString();
        if (counter === target) {
          clearInterval(timerInterval);
        }
      }, stepTime);
    });
  }
}
