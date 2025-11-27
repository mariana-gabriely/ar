if (typeof AFRAME !== 'undefined') {
    AFRAME.registerComponent('steam-system', {
        init: function () {
            this.particles = [];
            for (let i = 0; i < 10; i++) {
                let p = document.createElement('a-entity');
                p.setAttribute('geometry', 'primitive: sphere; radius: 0.1');
                p.setAttribute('material', 'color: #FFF; transparent: true; opacity: 0.0; shader: flat');
                this.el.appendChild(p);
                this.particles.push({ el: p, offset: Math.random() * 6, life: Math.random() });
            }
        },
        tick: function (time, timeDelta) {
            this.particles.forEach(p => {
                p.life += 0.015;
                if (p.life > 1) p.life = 0;
                let y = p.life * 1.5;
                let x = Math.sin(time * 0.002 + p.offset) * 0.2 * p.life;
                p.el.object3D.position.set(x, y, 0);
                let op = p.life < 0.2 ? p.life * 2 : 0.4 - (p.life - 0.2) * 0.5;
                p.el.setAttribute('material', 'opacity', op > 0 ? op : 0);
                let s = 1 + p.life * 3;
                p.el.object3D.scale.set(s, s, s);
            });
        }
    });
}