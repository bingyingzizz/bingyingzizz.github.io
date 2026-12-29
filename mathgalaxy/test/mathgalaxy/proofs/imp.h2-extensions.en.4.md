# imp.h2-extensions · implication · draft translation

**Normalization and coordinate changes.** Take an arbitrary cocycle $c$ and write $d=c(1,1)$. Substitute $(1,1,g)$ and $(g,1,1)$ into the cocycle identity, respectively, to obtain $c(1,g)=d$ and $c(g,1)=g\cdot d$. Choose the constant cochain $u(g)=-d$. Then $c'=c+\delta u$ is normalized. For any $u$, the map
$$T_u:E_c\to E_{c+\delta u},\qquad (a,g)\mapsto(a-u(g),g)$$
is a bijection preserving the multiplication in the statement. Indeed, the first coordinate of the product of the images is $a+g\cdot b+c(g,h)-u(gh)$, exactly the first coordinate of the image of the product. It preserves the projection and sends $(a-d,1)$ to $(a-d-u(1),1)$, in agreement with the value of the new cocycle at $(1,1)$, namely $d+u(1)$.

> continued in proofs/imp.h2-extensions.en.5.md
