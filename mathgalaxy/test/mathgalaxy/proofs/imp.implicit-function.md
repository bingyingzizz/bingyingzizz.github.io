# 对 $\Phi(x,y) = (x, F(x,y))$ 用逆映射定理 $\implies$ 隐函数定理
`imp.implicit-function` · 推出 · strong 边 · 根 `../`

`thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 → `thm.implicit-function` 隐函数定理

令 $\Phi(x,y)=(x,F(x,y))$。它是 $C^1$ 映射，$\Phi(a,b)=(a,0)$。其导数为分块下三角矩阵

$$D\Phi(x,y)=\begin{pmatrix}I_n&0\\D_xF(x,y)&D_yF(x,y)\end{pmatrix},\qquad \det D\Phi=\det D_yF.$$

在 $(a,b)$ 处它可逆。逆映射定理给出开邻域 $O\subset U$、$P\ni(a,0)$，使 $\Phi:O\to P$ 是 $C^1$ 微分同胚，且 $D\Phi$ 在 $O$ 上处处可逆。因此 $D_yF$ 也在 $O$ 上处处可逆。

逆映射保留第一分量，写成 $\Theta(x,z)=(x,\theta(x,z))$。取开邻域 $V_0\ni a$、$W\ni b$ 使 $V_0\times W\subset O$。在开集 $\{x:(x,0)\in P\}$ 上令 $g(x)=\theta(x,0)$，则 $g$ 为 $C^1$ 且 $g(a)=b$。取 $V=V_0\cap g^{-1}(W)$，它是 $a$ 的开邻域。

> 续见 proofs/imp.implicit-function.2.md
