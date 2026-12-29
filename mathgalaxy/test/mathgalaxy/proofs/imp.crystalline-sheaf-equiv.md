# 在恒等映射处实化，再沿结构映射取逆像
`imp.crystalline-sheaf-equiv` · 推出 · strong 边 · 根 `../`

`def.crystalline-sheaf` 晶体层 + `def.sheaf` 层 + `prop.left-adjoint-unique` 左伴随唯一 + `def.topos-morphism` 拓扑斯的态射 + `def.cat-equivalence` 范畴等价 + `prop.lex-continuous-topos-morphism` 保有限极限的连续函子与景态射 → `prop.crystalline-sheaf-equiv` 晶体层与基空间上的层

连续映射的开集逆像保持有限交、全空间及开覆盖，因而给出连续左正合的景函子；由 `prop.lex-continuous-topos-morphism`，相应层逆像存在。对 $X$ 上的层 $A$，在 $f:Y\to X$ 处取 $f^{-1}A$。对 $g:Z\to Y$ 取典范比较 $g^{-1}f^{-1}A\cong(fg)^{-1}A$。由 `prop.left-adjoint-unique`，这是逆像与直像伴随及 $(fg)_*=f_*g_*$ 给出的同构；三次复合时，两条比较都是复合直像函子的恒等自然变换在伴随下的对应，故满足复合相容性，恒等箭头也如此。具体地，

> 续见 proofs/imp.crystalline-sheaf-equiv.2.md
