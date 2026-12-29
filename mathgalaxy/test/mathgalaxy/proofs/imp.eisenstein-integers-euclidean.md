# 在复平面中取邻近格点作商
`imp.eisenstein-integers-euclidean` · 推出 · strong 边 · 根 `../`

`def.euclidean-domain` Euclid 整环 + `prop.complex-field` 复数域与模的乘法性 → `prop.eisenstein-integers-euclidean` Eisenstein 整数环是 Euclid 整环

直接计算得 $\omega^2=-1-\omega$，故 $\mathbb{Z}[\omega]$ 对乘法封闭，又 $\bar\omega=\omega^2$，故对共轭封闭。它是 $\mathbb{C}$ 的含 $1$ 子环，从而是整环。
$$N(a+b\omega)=a^2-ab+b^2$$
是整数，由 $N(z)=z\bar z$ 知 $N$ 乘法性成立，且 $z\ne0$ 时为正。

设 $a,b\in\mathbb{Z}[\omega]$，$b\ne0$。$a/b=a\bar b/N(b)=x+y\omega$，$x,y\in\mathbb{Q}$。取整数 $m,n$ 使 $|x-m|\le\frac12$、$|y-n|\le\frac12$，令 $q=m+n\omega$、$r=a-qb\in\mathbb{Z}[\omega]$。记 $u=x-m$、$v=y-n$，则
$$|u+v\omega|^2=u^2-uv+v^2\le\tfrac34 .$$
若 $r=0$ 即得整除。否则由 $r=b(u+v\omega)$ 得 $N(r)=|b|^2\,|u+v\omega|^2\le\tfrac34N(b)<N(b)$，满足带余除法的要求。
