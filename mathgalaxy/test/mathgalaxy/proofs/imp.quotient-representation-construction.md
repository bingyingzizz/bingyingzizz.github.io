# 利用子表示的不变性把作用传到陪集
`imp.quotient-representation-construction` · 推出 · strong 边 · 根 `../`

`prop.quotient-vs-construction` 商空间运算与自然投影 + `def.subrepresentation` 子表示 + `prop.unital-representation-module` 含幺表示与左模的对应 + `prop.quotient-module-construction` 商模的运算与自然投影 + `def.representation-morphism` 表示同态 → `prop.quotient-representation-construction` 商表示的良定义与投影

由商空间的构造，$\pi(v)=v+W$ 是核为 $W$ 的满线性映射。对任一作用算子 $T$，若 $v-v'\in W$，由不变性有 $Tv-Tv'=T(v-v')\in W$，所以 $\bar T(v+W)=Tv+W$ 不依赖代表元。陪集运算给出 $\bar T$ 的线性，且 $\bar T\pi=\pi T$，这正是交织条件。

在任意陪集上计算可得 $\overline{S+T}=\bar S+\bar T$、$\overline{cT}=c\bar T$、$\overline{ST}=\bar S\bar T$，恒等算子诱导恒等算子。于是代数作用仍线性且保乘法。对群作用，$g^{-1}$ 诱导的算子就是 $g$ 诱导的算子的逆，群乘法也保持。

> 续见 proofs/imp.quotient-representation-construction.2.md
