# 检验两个值，再计算剩余类的幂
`imp.four-element-field` · 推出 · strong 边 · 根 `../`

`prop.low-degree-root-test` 二、三次多项式的无根判据 + `prop.poly-quotient-field-iff-irreducible` 不可约与商环成域 + `prop.polynomial-quotient-basis` 多项式商环的余式基 → `ex.finite-field` 四元域

把 $0,1$ 代入 $x^2+x+1$，所得都是 $1$。由二、三次多项式的无根判据，这个二次多项式不可约。由不可约与商环成域判据，$E$ 是域。

由多项式商环的余式基，元素唯一写成 $a+b\omega$，其中 $a,b\in\mathbb F_2$，因此恰有四个元素。在商环中 $\omega^2+\omega+1=0$，而特征为二，所以 $\omega^2=1+\omega$。再乘 $\omega$ 得 $\omega^3=\omega+\omega^2=1$。前三个幂 $1,\omega,\omega^2$ 恰好列出全部非零元。

> 商环 $E=\mathbb F_2[x]/(x^2+x+1)$ 是四元域。记 $\omega=x+(x^2+x+1)$，则 $\omega^2=1+\omega$、$\omega^3=1$，非零元乘法群由 $\omega$ 生成。
