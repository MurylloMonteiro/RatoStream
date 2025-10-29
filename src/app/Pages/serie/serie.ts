import { AfterViewInit, Component, ElementRef, Renderer2, ViewChild } from '@angular/core';
import { Header } from "../../Components/header/header";
import { Player } from "../../Components/player/player";

@Component({
  selector: 'app-serie',
  imports: [Header, Player],
  templateUrl: './serie.html',
  styleUrl: './serie.css',
})
export class Serie implements AfterViewInit {

  urlLocal: String = "http://localhost:3000";

  constructor(private renderer: Renderer2) {}
  
  @ViewChild("MostrarFilmes") MostrarFilmes!:  ElementRef<HTMLDivElement>;
  

  titulo: string = " Titulo padrao Em caso de falha da api";
  sinopse : string = "Sinopse em falha ";
  capa: string = "https://imgs.search.brave.com/MGoxElKAlprliGnDYtIcWuELFNVjugEQ-oCu4CNd37U/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kaWNp/b25hcmlvbXBiLmNv/bS5ici93cC1jb250/ZW50L3VwbG9hZHMv/MjAyMy8wMy9tYW5v/ZWwtZ29tZXMuanBl/Zw";
  
  
  
 
  


  async BuscarFilme(){
    //leitura da url 
    const parametros = await new URLSearchParams(window.location.search);

    const id = parametros.get('id');

    console.log("Serie ID " + id)


    //Busca titulo e sinopse na API
    const reponseInfo = await fetch(`http://localhost:3000/SerieInfo?id=${id}`)
    
    const data = await reponseInfo.json();

    this.titulo = data.Titulo;
    this.sinopse = data.Sinopse;
    this.capa = data.capa;


    console.log(data.Titulo, data.Sinopse, data.capa)

    this.CriarInfo(this.titulo, this.sinopse, this.capa);


  }


  CriarInfo(TituloFilme: String, Sinopse: string, capa: string){
    //criaçao das divs
    const divPai = this.renderer.createElement('div');
    const divfilha = this.renderer.createElement('div');
    const divImage = this.renderer.createElement('div');

    //criação dos elementos
    const h1 = this.renderer.createElement('h1');
    const parag = this.renderer.createElement('p');
    const img = this.renderer.createElement('img');

    //adicionando class
    this.renderer.addClass(divPai, "mostrafilme");
    this.renderer.addClass(divfilha, "infos");
    this.renderer.addClass(divImage, "Image");


    //setando os atributos
    this.renderer.setAttribute(img, "src", capa)
    this.renderer.setProperty(h1, 'innerText', TituloFilme);
    this.renderer.setProperty(parag, 'innerText', Sinopse );

    
    //adicionar os elementos
    this.renderer.appendChild(divfilha, h1);
    this.renderer.appendChild(divfilha, parag);
    this.renderer.appendChild(divImage, img );
    //divs
    this.renderer.appendChild(divPai, divfilha);
    this.renderer.appendChild(divPai, divImage);


    //adicionando ao container no html
    this.renderer.appendChild(this.MostrarFilmes.nativeElement, divPai)

  }



  ngAfterViewInit(){
    this.BuscarFilme()

    
    
  }

}
