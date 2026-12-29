# 按乘积分解重排有限和
`imp.dirichlet-convolution-laws` · 推出 · strong 边 · 根 `../`

`def.dirichlet-convolution` Dirichlet 卷积 + `def.multiplicative-function` 积性函数 + `thm.fundamental-arithmetic` 算术基本定理 → `prop.dirichlet-convolution-laws` Dirichlet 卷积的运算律与积性

写成 $\sum_{ab=n} f(a)g(b)$，交换两个变量即得交换律。两种括号都展开为 $\sum_{abc=n}f(a)g(b)h(c)$，故结合。与 $\varepsilon$ 卷积仅在对应因子为 $1$ 时有贡献。

若 $(m,n)=1$，由唯一分解，$mn$ 的每个正因数唯一写成 $uv$，其中 $u\mid m,v\mid n$。两对因子 $u,v$ 与 $m/u,n/v$ 分别互素，故
$$(f*g)(mn)=\sum_{u\mid m,v\mid n}f(u)g(m/u)f(v)g(n/v)=(f*g)(m)(f*g)(n).$$
又 $(f*g)(1)=1$，故为积性函数。
