# 层条件化为余积与商条件
`imp.precanonical-sheaf` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `def.precanonical-topology` 预标准拓扑 + `prop.precanonical-site` 预标准覆盖的三条公理 + `thm.sheaf-descent` 层的下降条件 + `prop.regular-epi-kernel-pair` 正则满态射的核对刻画 → `prop.precanonical-sheaf` 预标准拓扑下的层

**(层 $\implies$ 两条)**
- **余积变积。** 对有限族 $(X_{i})_{i\in I}$ 令 $X=\coprod_{i}X_{i}$，取覆盖 $(\iota_{i} : X_{i}\to X)_{i}$（$\coprod_{i}X_{i}\to X$ 是恒等，当然满）。余积不交：$i\ne j$ 时 $X_{i}\times_{X}X_{j}\cong 0$（始对象）；$i=j$ 时 $X_{i}\times_{X}X_{i}\cong X_{i}$（$\iota_{i}$ 单）。空族 $I=\emptyset$ 覆盖 $X=0$（$\coprod_{\emptyset}=0\to0$ 恒等，满），层条件读作 $F(0)\cong\prod_{\emptyset}=1$。而 $i\ne j$ 的项是 $F(0)=1$，不加条件；$i=j$ 的两个平行箭头都是恒等。故等化子就是 $F(X)\cong\prod_{i}F(X_{i})$（单支恒等覆盖给不出这条，必须用各支注入 $\iota_{i}$ 与不交性）。
- 

> 续见 proofs/imp.precanonical-sheaf.3.md
