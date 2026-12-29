# 由闭集上的局部代表构造延拓
`imp.fine-flabby-soft` · 推出 · strong 边 · 根 `../`

`def.fine-sheaf` 细层 + `def.flabby-sheaf` 松弛层 + `def.soft-sheaf` 软层 + `prop.paracompact-closed-refinement` 闭加细 + `def.paracompact` 仿紧空间 → `prop.fine-flabby-soft` 松弛层与细层的软性

**松弛层。** 由 `prop.paracompact-closed-refinement` 取局部有限闭加细 $(F_i)$，对应的环境代表记为 $t_i$。对每个 $x\in D$，不含 $x$ 的块之并闭，故可取开邻域 $W_x$ 避开它们。含 $x$ 的有限多个块的代表在 $x$ 处芽相同，进一步缩小 $W_x$ 使这些代表在其上都有定义并一致，记共同截面为 $u_x$。若 $z\in W_x\cap W_y$，任取含 $z$ 的块 $F_i$，则 $x,y\in F_i$，故 $u_x,u_y$ 在交上均等于 $t_i$。于是可粘合成 $D$ 的某个开邻域上的代表，再由松弛性延拓。
