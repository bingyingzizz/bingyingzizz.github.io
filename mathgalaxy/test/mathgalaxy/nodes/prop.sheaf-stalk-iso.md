# 茎判别层同构　`prop.sheaf-stalk-iso`
拓扑空间上的层同构可在逐点的茎上检验
layer 15 · 命题 · 层与拓扑 · 范畴论
[在星图里打开](../#n=prop.sheaf-stalk-iso)　·　[节点索引](../index.md)

所属主题 · [层](./def.sheaf.md)

设 $u:F\to G$ 是拓扑空间 $X$ 上的集合值层态射。若所有 $u_x:F_x\to G_x$ 都是单射，则每个开集上的 $u_U$ 都是单射。$u$ 为同构当且仅当所有 $u_x$ 都是双射。对阿贝尔群层结论相同。

## 为什么成立（入边，证明在 proofs/）
- [`prop.stalk-separated`](../nodes/prop.stalk-separated.md) 茎与分离预层 + [`def.sheaf`](../nodes/def.sheaf.md) 层 + [`def.stalk`](../nodes/def.stalk.md) 茎与芽：先用分离性证唯一，再粘合局部原像　[proofs/imp.sheaf-stalk-iso.md](../proofs/imp.sheaf-stalk-iso.md)

- …另有入边，续页见 [第 2 页](./prop.sheaf-stalk-iso.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.sheaf-stalk-iso.3.md)

refs: Hartshorne, Algebraic Geometry, II, §1, Sheaves

引用：`prop.sheaf-stalk-iso`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
