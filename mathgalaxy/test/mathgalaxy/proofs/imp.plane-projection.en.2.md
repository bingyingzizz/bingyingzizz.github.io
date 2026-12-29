# imp.plane-projection · implication · draft translation

Write $e_1,e_2,e_3$ for the standard basis. Then $W=\operatorname{span}(e_1,e_2)$. A vector $v=(x,y,z)$ belongs to $W^\perp$ if and only if $x=\langle e_1,v\rangle=0$ and $y=\langle e_2,v\rangle=0$, so
$$W^\perp=\{(0,0,z):z\in\mathbb R\}.$$
Every $b=(b_1,b_2,b_3)$ decomposes as
$$b=(b_1,b_2,0)+(0,0,b_3),$$
with the two terms in $W$ and $W^\perp$, respectively. Since $W\cap W^\perp=\{0\}$, the decomposition is unique, so $\mathbb R^3=W\oplus W^\perp$. By `def.orthogonal-projection`, the projection of $b$ is $(b_1,b_2,0)$. Taking $b$ in turn to be the vectors $e_1,e_2,e_3$ gives the three columns of the projection matrix as $e_1,e_2,0$, so $P=\operatorname{diag}(1,1,0)$.

[Chinese original](./imp.plane-projection.md)
