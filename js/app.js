// слухаємо рух миші й записуємо поточне зміщення курсора
document.addEventListener('mousemove', (e) => {
    // перезапис style з допомогою Object.assign, <html> буде мати ці інлайн стилі
    // нюанс перезаписує атрибут style на <html> цілком. Якщо там уже були якісь інлайн-стилі, вони затруться
    // document.documentElement = <html>
    Object.assign(document.documentElement, {
        // clientX/Y координати курсору (початок зліва зверху) , {}deg у градуси маштабуємо
        style: `
            --MOVE-X:${(e.clientX - window.innerWidth / 2)* -0.005}deg;
            --MOVE-Y:${( e.clientY - window.innerHeight / 2) * -0.01}deg;
        `
    })
})