# 把未定元的剩余类作为所需的根
`imp.adjoin-root` · 推出 · strong 边 · 根 `../`

`thm.poly-ufd` K[x] 是唯一分解整环 + `prop.poly-quotient-field-iff-irreducible` 不可约与商环成域 + `prop.polynomial-quotient-basis` 多项式商环的余式基 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 → `lem.adjoin-root` 添入一个根的次数上界

由多项式唯一分解，$f$ 有不可约因子。任取其中一个，记为 $p$。令 $E=F[x]/(p)$，由不可约与商环成域判据，$E$ 是域。记 $\alpha=x+(p)$。由多项式商环的余式基，$F$ 嵌入 $E$。把每个 $c\in F$ 与它的像等同，$E$ 就成为 $F$ 的扩域。同一结论还给出 $p(\alpha)=0$，且 $E$ 的每个元素都能写成 $\alpha$ 的多项式。因此 $E=F(\alpha)$，基的长度给出 $[E:F]=\deg p$。写 $f=pq$，则 $f(\alpha)=0$。因 $q\ne0$，乘积次数公式给出 $n=\deg p+\deg q$，故 

> 续见 proofs/imp.adjoin-root.2.md
