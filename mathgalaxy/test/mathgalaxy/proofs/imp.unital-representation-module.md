# 把作用写成算子，再取值
`imp.unital-representation-module` · 推出 · strong 边 · 根 `../`

`def.algebra-representation` 代数的线性表示 + `def.module` 模 → `prop.unital-representation-module` 含幺表示与左模的对应

给定含幺表示 $\theta$，置 $av=\theta(a)v$。对两个变量的加法分别由 $\theta$ 和 $\theta(a)$ 的线性保证。乘法与单位条件给出 $(ab)v=a(bv)$ 和 $1_Av=v$，且 $(\lambda1_A)v=\lambda v$。

反过来，在含幺左模上定义 $\theta(a)v=av$。因为 $\lambda1_A$ 居中，$\theta(a)$ 保持数乘，故为线性算子。模公理又保证 $a\mapsto\theta(a)$ 线性、保乘法且保单位。两次改写显然恢复同一作用。

> 续见 proofs/imp.unital-representation-module.2.md
