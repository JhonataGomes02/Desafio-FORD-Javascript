const carouselArr = [];

class Carousel {
    static currentImageIndex = 0;
    static intervalId = null;

    constructor(image, title, url) {
        this.image = image;
        this.title = title;
        this.url = url;
    }

    static Start(arr) {
        this.Next(arr); 

        this.intervalId = setInterval(() => {
            this.Next(arr);
        }, 2000);
    }

    static Next(arr) {
        const carouselDiv = document.getElementById('carousel');
        const titleDiv = document.getElementById('carousel-title');

        if (carouselDiv && titleDiv) {
            const imageHtml = `<a href="${arr[this.currentImageIndex].url}"><img src="img/${arr[this.currentImageIndex].image}" /></a>`;
            const titleHtml = `<a href="${arr[this.currentImageIndex].url}">${arr[this.currentImageIndex].title}</a>`;

            carouselDiv.innerHTML = imageHtml;
            titleDiv.innerHTML = titleHtml;

            this.currentImageIndex++;

            if (this.currentImageIndex >= arr.length) {
                this.currentImageIndex = 0;
            }
        } else {
            console.error("As divs com ID 'carousel' ou 'carousel-title' não foram encontradas.");
            clearInterval(this.intervalId);
        }
    }
}