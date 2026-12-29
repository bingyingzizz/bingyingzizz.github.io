# 在 Banach 积空间上反演分块下三角导数
`imp.implicit-function-banach` · 推出 · strong 边 · 根 `../`

`thm.inverse-function-banach` 逆映射定理（Banach 版） + `prop.frechet-calculus` Fréchet 导数的基本性质 → `thm.implicit-function-banach` 隐函数定理（Banach 版）

取开邻域 $V_0\ni a$、$W\ni b$ 使 $V_0\times W\subset O$。设 $\pi_F$ 为向第二分量的投影，在 $(x,0)\in P$ 时定义 $g(x)=\pi_F\Theta(x,0)$。于是 $\Theta(x,0)=(x,g(x))$，$g(a)=b$。限制到有界线性嵌入 $x\mapsto(x,0)$ 并作有界线性投影保留 $C^1$ 性，且 $Dg(x)h=\pi_F D\Theta(x,0)(h,0)$。

取开邻域 $V=V_0\cap g^{-1}(W)$。若 $(x,y)\in V\times W$，则 $F_0(x,y)=0$ 等价于 $\Phi(x,y)=(x,0)$，即 $(x,y)=\Theta(x,0)$。这给出逐点唯一性；在 $(x,g(x))$ 处使用上面的分块逆公式就得 $Dg(x)h=-B^{-1}Ah$。
