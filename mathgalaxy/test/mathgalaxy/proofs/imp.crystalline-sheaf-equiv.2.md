# 在恒等映射处实化，再沿结构映射取逆像
`imp.crystalline-sheaf-equiv` · 推出 · strong 边 · 根 `../`

`def.crystalline-sheaf` 晶体层 + `def.sheaf` 层 + `prop.left-adjoint-unique` 左伴随唯一 + `def.topos-morphism` 拓扑斯的态射 + `def.cat-equivalence` 范畴等价 + `prop.lex-continuous-topos-morphism` 保有限极限的连续函子与景态射 → `prop.crystalline-sheaf-equiv` 晶体层与基空间上的层

在 $Y$ 处取 $\Gamma(Y,f^{-1}A)$，沿 $g$ 拉回截面并用该比较同构。开集嵌入的逆像就是限制，所以这给出大景上的层，且在 $Y$ 上的实化正是 $f^{-1}A$。层态射逐处取逆像，得到函子。
在 $\mathrm{id}_X$ 处实化自然得到 $A$。反向，对晶体 $\mathcal F$，沿 $f:(Y,f)\to(X,\mathrm{id}_X)$ 的过渡同构 $f^{-1}\mathcal F_X\to\mathcal F_Y$ 对一切 $g$ 相容，这正是过渡态射的复合公理。取截面得到大景上层的同构，且对晶体态射自然。故两函子互为拟逆。

> 这里的晶体条件沿所有连续映射施加，层条件只需对开覆盖检验。
