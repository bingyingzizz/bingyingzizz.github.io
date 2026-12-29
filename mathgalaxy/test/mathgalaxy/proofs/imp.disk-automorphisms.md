# 移到原点后对映射及其逆用 Schwarz 引理
`imp.disk-automorphisms` · 推出 · strong 边 · 根 `../`

`lem.schwarz` Schwarz 引理 → `prop.disk-automorphisms` 单位圆盘的全纯自同构

**第一条。** 当 $|z|\le1$ 时 $|\bar a z|<1$，分母不为零，故 $\varphi_a$ 在闭圆盘的邻域内全纯。展开得
$$|1-\bar a z|^2-|z-a|^2=1+|a|^2|z|^2-|z|^2-|a|^2=(1-|a|^2)(1-|z|^2),$$
除以 $|1-\bar a z|^2$ 就是模的等式。于是 $\varphi_a$ 把圆盘映入圆盘，把单位圆周映入单位圆周。对商求导，分子为 $(1-\bar a z)+\bar a(z-a)=1-|a|^2$，得导数公式。

对 $|z|\le1$ 直接代入，有
$$\varphi_{-a}(\varphi_a(z))=\frac{(z-a)+a(1-\bar a z)}{(1-\bar a z)+\bar a(z-a)}=\frac{(1-|a|^2)z}{1-|a|^2}=z.$$
把 $a$ 换成 $-a$ 得另一方向的复合。因此 $\varphi_a$ 在圆盘和单位圆周上分别为双射，逆映射 $\varphi_{-a}$ 也全纯。由定义 $\varphi_a(a)=0$。

> 续见 proofs/imp.disk-automorphisms.2.md
