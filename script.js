function updateTime() {
    const now = new Date();

    // --- DAY CALCULATIONS ---
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const msInDay = 24 * 60 * 60 * 1000;
    const passedDay = now - startOfDay;
    const dayPercent = (passedDay / msInDay) * 100;
    
    // Format Day Label
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('day-current-time').innerText = `${hours}:${minutes}:${seconds}`;

    // --- WEEK CALCULATIONS ---
    // Make Monday the first day of the week
    const dayOfWeek = now.getDay(); // 0 = Sun, 1 = Mon, etc.
    const daysSinceMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    const startOfWeek = new Date(startOfDay.getTime() - (daysSinceMonday * msInDay));
    const msInWeek = 7 * msInDay;
    const passedWeek = now - startOfWeek;
    const weekPercent = (passedWeek / msInWeek) * 100;
    
    // Format Week Label
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    document.getElementById('week-current-time').innerText = days[now.getDay()];

    // --- YEAR CALCULATIONS ---
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const endOfYear = new Date(now.getFullYear() + 1, 0, 1);
    const msInYear = endOfYear - startOfYear;
    const passedYear = now - startOfYear;
    const yearPercent = (passedYear / msInYear) * 100;
    
    // Format Year Label
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    document.getElementById('year-current-time').innerText = `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

    // --- UPDATE UI ---
    
    // Update Bars
    document.getElementById('bar-day').style.width = `${dayPercent}%`;
    document.getElementById('bar-week').style.width = `${weekPercent}%`;
    document.getElementById('bar-year').style.width = `${yearPercent}%`;

    // Update Text (Completed)
    document.getElementById('val-day-completed').innerText = `${dayPercent.toFixed(4)}%`;
    document.getElementById('val-week-completed').innerText = `${weekPercent.toFixed(4)}%`;
    document.getElementById('val-year-completed').innerText = `${yearPercent.toFixed(4)}%`;

    // Update Text (Left)
    document.getElementById('val-day-left').innerText = `${(100 - dayPercent).toFixed(4)}%`;
    document.getElementById('val-week-left').innerText = `${(100 - weekPercent).toFixed(4)}%`;
    document.getElementById('val-year-left').innerText = `${(100 - yearPercent).toFixed(4)}%`;
    
    requestAnimationFrame(updateTime);
}

// Start the loop
updateTime();
