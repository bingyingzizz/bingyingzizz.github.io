# 阿贝尔群范畴 Ab　`def.category-of-abelian-groups`　·　说明
根 `../`

取整数环为底环，模范畴与阿贝尔群范畴的对应见 `prop.zmod-is-ab`。由此可用 `prop.module-category-properties` 和 `thm.mod-enough-projectives`。

态射逐点相加，复合对两个变量分别可加。有限直和同时是积与余积。群同态的核与余核分别是通常的核子群与按像取商的群。

取 `thm.hom-tensor-adjunction-mod` 中的底环为整数环。张量积的单位对象是 $\mathbb Z$。内 Hom 是带逐点加法的同态群，闭结构由下列自然同构给出：
$$\operatorname{Hom}(A\otimes_{\mathbb Z}B,C)\cong\operatorname{Hom}(A,\operatorname{Hom}(B,C)).$$
这里的对应把 $u$ 送到 $a\mapsto(b\mapsto u(a\otimes b))$。

自由阿贝尔群是投射对象。$\mathbb Q/\mathbb Z$ 是内射余生成元，典范嵌入的靶通常是它的积：
$$A\longrightarrow\prod_{\chi:A\to\mathbb Q/\mathbb Z}\mathbb Q/\mathbb Z,\quad a\longmapsto(\chi(a))_\chi.$$
单射性见 `prop.character-cogenerator`。指标 $\chi$ 遍历所有群同态。
