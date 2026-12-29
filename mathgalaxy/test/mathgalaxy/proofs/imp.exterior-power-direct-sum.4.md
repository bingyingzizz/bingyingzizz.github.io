# 构造互逆映射
`imp.exterior-power-direct-sum` · 推出 · strong 边 · 根 `../`

`prop.exterior-module-universal-and-operations` 模外幂的泛性质与运算 + `def.exterior-power-module` 交换环上模的外幂 + `def.tensor-module` 张量积 + `prop.module-tensor-universal` 张量积对双线性映射万有 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 → `thm.exterior-power-direct-sum` 直和的外幂分解

由外幂的泛性质得 $\beta:\bigwedge^n(M\oplus N)\to\bigoplus_{k=0}^n(\bigwedge^k M\otimes_R\bigwedge^{n-k}N)$。在生成元上 $\beta\alpha(a\otimes b)=a\otimes b$（只有把来自第一模的所有位置排在前面的那个 $T$ 可能给出非零项）。把每个 $z_i=(x_i,0)+(0,y_i)$ 展开外积并重排即得 $\alpha\beta=\mathrm{id}$。

补充：$n=0$ 时两端都是 $R$。$\alpha$ 在第 $k$ 项上的定义式对两个外幂分别是线性的，故经张量积分解；$\beta$ 的交错性论证只用到两项互为相反元，在特征 $2$ 下同样成立。

> 续见 proofs/imp.exterior-power-direct-sum.5.md
