# 在差与和之间选取反射方向
`imp.equal-norm-isometry` · 推出 · strong 边 · 根 `../`

`def.form-isometry` 双线性空间的等距同构 + `def.bilinear-form` 双线性型 → `lem.equal-norm-isometry` 等二次型值向量的等距变换

对 $q(v)\ne0$ 令 $s_v(z)=z-2\beta(z,v)v/q(v)$。它将 $v$ 送到 $-v$，且 $\beta(s_v(z),v)=-\beta(z,v)$，所以 $s_v^2=I$。展开 $\beta(s_v(z),s_v(w))$ 时，除 $\beta(z,w)$ 外的三项之和为
$$(-2-2+4)\frac{\beta(z,v)\beta(w,v)}{q(v)}=0.$$
故 $s_v$ 是等距同构。

若 $q(x-y)\ne0$，由 $q(x-y)=2(q(x)-\beta(x,y))$ 得 $s_{x-y}(x)=y$。否则 $q(x+y)=4q(x)\ne0$，同一计算给 $s_{x+y}(x)=-y$，再复合保持双线性型的 $-I$ 即可。
