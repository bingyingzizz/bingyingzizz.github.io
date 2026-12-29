# Cauchy 积分公式　`thm.cauchy-integral-formula`　·　说明
根 `../`

**核心是挖洞**：被积函数 $f(\zeta)/(\zeta - z)$ 在 $\zeta = z$ 处未定义且一般不能全纯延拓，所以这里先挖去一个小圆盘，再在 $\Omega$ 的剩余部分使用 Cauchy 定理。

(2) 中绕数 $\operatorname{Ind}(\gamma,z)$ 记录 $\gamma$ 绕 $z$ 的圈数；当 $\gamma$ 是正向简单闭曲线且 $z$ 在其内部时它等于 $1$，$z$ 在外部时等于 $0$。区域上的条件不能省：$U=\mathbb{C}\setminus\{0\}$、$f(\zeta)=1/\zeta$、$\gamma$ 为单位圆、$z=2$ 时，$\operatorname{Ind}(\gamma,z)=0$ 而右端等于 $-1/2$。

高阶导数公式来自对积分核逐次求导。
