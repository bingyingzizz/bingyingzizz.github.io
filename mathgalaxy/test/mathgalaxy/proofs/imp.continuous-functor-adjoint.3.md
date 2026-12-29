# 复合 Kan 延拓与层化的伴随
`imp.continuous-functor-adjoint` · 推出 · strong 边 · 根 `../`

`def.continuous-functor` 连续函子（景之间） + `thm.induced-topos-morphism` 任意函子诱导拓扑斯态射 + `thm.sheafification` 层化 + `lem.yoneda` 米田引理 → `prop.continuous-functor-adjoint` 连续函子的层逆像

取 $F=ah_X$。由伴随、层化的泛性质和 `lem.yoneda`，
$$\operatorname{Hom}(f^{-1}(ah_X),H)\cong\operatorname{Hom}(ah_X,f_*H)\cong(f_*H)(X)=H(g(X))\cong\operatorname{Hom}(a'h_{g(X)},H).$$
它对 $H$ 自然，故再由 `lem.yoneda` 得 $f^{-1}(ah_X)\cong a'h_{g(X)}$。∎
