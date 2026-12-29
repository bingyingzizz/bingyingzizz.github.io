# 对 $\Phi(x,y) = (x, F(x,y))$ 用逆映射定理 $\implies$ 隐函数定理
`imp.implicit-function` · 推出 · strong 边 · 根 `../`

`thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 → `thm.implicit-function` 隐函数定理

对 $x\in V$ 有 $\Phi(x,g(x))=(x,0)$。若 $y\in W$ 也满足 $F(x,y)=0$，则 $(x,y)$ 与 $(x,g(x))$ 都属于 $O$，由单射性 $y=g(x)$。最后对 $F(x,g(x))=0$ 用链式法则得 $D_xF+D_yF\,Dg=0$，两偏导均在 $(x,g(x))$ 取值，左乘 $(D_yF)^{-1}$ 即得公式。
