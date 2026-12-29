# 逐点 Kan 延拓化为滤过余极限
`imp.lex-continuous-topos-morphism` · 推出 · strong 边 · 根 `../`

`prop.continuous-functor-adjoint` 连续函子的层逆像 + `def.morphism-of-sites` 景的态射 + `def.topos-morphism` 拓扑斯的态射 + `prop.kan-extension-exists` 有余极限时 Kan 延拓总存在 + `prop.filtered-exact` 滤过余极限正合 + `thm.sheafification` 层化 + `thm.sheaf-descent` 层的下降条件 → `prop.lex-continuous-topos-morphism` 保有限极限的连续函子与景态射

这个指标范畴滤过。终对象给出 $X'\to g(1)=1$，故它非空。对 $v_1:X'\to g(X_1)$ 与 $v_2:X'\to g(X_2)$，因 $g(X_1\times X_2)=g(X_1)\times g(X_2)$，箭头 $(v_1,v_2)$ 给出二者的共同后继。设 $k,l:X_2\rightrightarrows X_1$ 满足 $g(k)v_2=g(l)v_2$，则 $v_2$ 经 $g(\operatorname{Eq}(k,l))=\operatorname{Eq}(g(k),g(l))$ 分解，这给出使两支平行箭头相等的后继。由 `prop.filtered-exact`，左 Kan 延拓逐点保持有限极限，故 $f^{-1}$ 左正合。按 `def.morphism-of-sites` 与 `def.topos-morphism`，即得所求的景态

> 续见 proofs/imp.lex-continuous-topos-morphism.3.md
