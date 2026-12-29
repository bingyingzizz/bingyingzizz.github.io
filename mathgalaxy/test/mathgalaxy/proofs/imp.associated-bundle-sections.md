# 沿主丛纤维把截面与等变映射互相还原
`imp.associated-bundle-sections` · 推出 · strong 边 · 根 `../`

`def.associated-bundle` 配丛 + `prop.principal-bundle-transitions` 主丛的转移函数 + `prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `def.vector-bundle` 向量丛 → `prop.associated-bundle-sections` 配丛的局部平凡化与截面

由等变平凡化 $\Phi_i$ 取局部截面 $s_i(b)=\Phi_i^{-1}(b,e)$，则 $\pi^{-1}(U_i)$ 中的每点唯一写成 $s_i(b)g$。映射 $(s_i(b)g,y)\mapsto(b,gy)$ 在每个轨道上恒定，故连续地降到商上，逆为连续映射 $(b,z)\mapsto[s_i(b),z]$。由 `prop.principal-bundle-transitions` 有 $s_j=s_i g_{ij}$，于是 $z_i=g_{ij}z_j$，故换图光滑。左作用是实或复线性表示时，$z\mapsto g_{ij}(b)z$ 还在相应标量域上线性，于是各条纤维得到与坐标无关的向量空间结构，这些坐标满足同一标量域上向量丛的定义。不同纤维用底空间分离，同一纤维内用局部积坐标分离，由底空间的 Lindelöf 性取

> 续见 proofs/imp.associated-bundle-sections.2.md
