
<!-- 

    1 - H1...

    2 - Menu Local {
        - Home
        - JavaScript
        - PHP
    }

    3 - Apresentação e Resolução dos Exercícios

-->

> #### **_[Página Inicial](../) - [JavaScript]() - [Python]()_**

<br><br>

# Resoluções em Java

``` Java

import java.util.Scanner;

public class Test {
    
    /*
     * 01 - Soma de dois números
     * Descrição: Ler (ou receber) dois números e devolver a soma.
    */
    public static double somaDoisNums(double a, double b) {
        System.out.println("\nSOMA DE DOIS NÚMEROS...");

        Scanner scanner = new Scanner(System.in);

        System.out.println("Insira o primeiro número: ");
        a = scanner.nextDouble();
        
        System.out.println("Insira o segundo número: ");
        b = scanner.nextDouble();
        
        scanner.close();

        return a + b;
    }
    
    
    /*
     * 02 - Par ou ímpar
     * Descrição: Dado um número inteiro, determinar se é par ou ímpar. Retorna "par" ou "ímpar".
    */
    public static String parOuImpar(int n) {
        System.out.println("\nPAR OU ÍMPAR");
        
        Scanner sc = new Scanner(System.in);

        System.out.print("Introduza um número inteiro: ");
        n = sc.nextInt();       // lê um inteiro do teclado

        sc.close();

        if (n % 2 == 0) {
            return n + " é \'Par\'";
        } else {
            return n + " é \'Ímpar\'";
        }
    }


    /*
     * 03 - Média de uma lista de números
     * Descrição: Receber uma lista/array de números e devolver a média aritmética. Tratamento para lista vazia (ex.: devolver null ou lançar erro).
    */
    public static String mediaValoresArray(double[] valores) {
        System.out.println("\nMÉDIA DE UMA LISTA DE NÚMEROS");
        
        // 1) Verificar se o array é nulo ou vazio -> evita divisão por zero
        if (valores == null || valores.length == 0) {
            
            return "Lista vazia ou nula...";

        } else {                // Caso o Array não esteja vazio...

            // 2) Somar todos os elementos (com um ciclo simples)
            double soma = 0.0;
            for (double n : valores) {
                soma += n;
            }

            // 3) Calcular e devolver a média
            return "A média dos valores da Lista é: " + (soma / valores.length);
            
        }

    }

    
    /*
     * 04 - Maior e menor num array
     * Descrição: Dado um array de números, retornar o maior e o menor valor (p. ex. como par (max, min)).
    */
    public static String minMaxArray(int[] nums) {
        System.out.println("\nVALORES \"MÁXIMO\" E \"MÍNIMO\" DO ARRAY...");
        
        // Se o array for nulo ou vazio, retorna...
        if (nums == null || nums.length == 0) {
            
            return "Lista \"Nula\"";

        } else {            // Se estiver preenchido, faça o seguinte:

            // Atribua o 1º valor do Array às variáveis que guardarão os valores "máximo" e "mínimo"
            int max = nums[0];
            int min = nums[0];

            // Ache os valores máximo e mínimo...
            for (int i = 1; i < nums.length; i++) {
                if (nums[i] > max) {
                    max = nums[i];
                }

                if (nums[i] < min) {
                    min = nums[i];
                }
            }

            return "Valor Máximo = " + max + " | " + "Valor Mínimo = " + min;
        }
        
    }

    
    /*
     * 05 - Contar vogais numa string
     * Descrição: Dada uma string, conta quantas vogais (a, e, i, o, u) existem (considerar maiúsculas e minúsculas).
    */
    public static String contarVogais(String texto) {
        System.out.println("\nQUANTIDADE DE VOGAIS DO TEXTO OU DA PALAVRA...");
        
        // Neste exemplo não será usado o Scanner, porém pode ser igualmente adaptado.

        // Definindo as demais variáveis à serem usadas...
        char c = ' ';
        int contador = 0;
        String vogais = "aeiouAEIOU";   // lista simples de vogais (maiúsculas e minúsculas) à comparar

        // Inspencionando cada caracter da String informada
        for (int i = 0; i < texto.length(); i++) {

            c = texto.charAt(i);
            
            if (vogais.indexOf(c) != -1) {      // se o carácter em causa estiver na string que estamos comparando (vogais)
                contador++;     // Add +1 ao contador
            }

        }

        return "A quantidade de vogais da string informada é: " + contador;
    }


    /* 
     * Função "main" para testar os exercícios propostos:
    */
    public static void main(String[] args) {
        
        System.out.println("\n");               // Quebra de linha proposital...

        /* 
            TESTES DE CÓDIGO - note que é RECOMENDÁVEL ou NECESSÁRIO testar cada exercício individualmente:
        */

        // 1º Exercício
        double n_soma_A = 0;        // Valor 1. Por indicar
        double n_soma_B = 0;        // Valor 2. Por indicar

        System.out.println("Soma = " + somaDoisNums(n_soma_A, n_soma_B));


        // 2º Exercício
        int n_parOuImpar_A = 0;     // Valor por indicar

        System.out.println("Paridade: " + parOuImpar(n_parOuImpar_A));


        // 3º Exercício
        double[] array_mediaValoresArray_A = {8, 9.5, 12, 15};      // Média esperada = 11,125
        double[] array_mediaValoresArray_B = {};                    // Média esperada = "Nula".

        System.out.println(mediaValoresArray(array_mediaValoresArray_A));
        System.out.println(mediaValoresArray(array_mediaValoresArray_B));
 

        // 4º Exercício
        int[] array_minMaxArray_A = {17, 25, 19};                   // Min esperado = 17 | Max esperado = 25
        int[] array_minMaxArray_B = {};                             // Valor(es) esperados = "Lista Nula"
        int[] array_minMaxArray_C = {-2};                           // Min esperado = -2 | Max esperado = -2

        System.out.println(minMaxArray(array_minMaxArray_A));
        System.out.println(minMaxArray(array_minMaxArray_B));
        System.out.println(minMaxArray(array_minMaxArray_C));
        
        
        // 5º Exercício
        String string_contarVogais_A = "Amarro";                    // Quantidade de vogais esperadas = 3
        String string_contarVogais_B = "Concatenando";              // Quantidade de vogais esperadas = 5

        System.out.println(contarVogais(string_contarVogais_A) + "\n");
        System.out.println(contarVogais(string_contarVogais_B) + "\n");

    }

}

```

<br><br>

<hr>

<br><br>

**_[Ir para o topo da página](#top)_ ☝☝**