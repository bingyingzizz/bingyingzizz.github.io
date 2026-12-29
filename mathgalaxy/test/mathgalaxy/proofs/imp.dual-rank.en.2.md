# imp.dual-rank · implication · draft translation

By `prop.kernel-image-vs`, both the kernel and the image are subspaces. Since the dual map is linear, the image of $T^{\ast}$ is a subspace. Every $\psi\circ T$ vanishes on $\ker T$. Conversely, suppose $\varphi$ vanishes on the kernel. Then $Tx\mapsto\varphi(x)$ defines a linear functional on the image. Indeed, if $Tx=Ty$, then $x-y$ lies in the kernel, so $\varphi(x)=\varphi(y)$, and the value at $aTx+Ty=T(ax+y)$ is $a\varphi(x)+\varphi(y)$. Extend a basis of the image to a basis of $W$ and prescribe the value zero on the added basis vectors. The linear extension theorem gives an extension $\psi$. Thus $\varphi=T^{\ast}\psi$.

> continued in proofs/imp.dual-rank.en.3.md
