import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { makeTopic } from '../../testing/fixtures';
import { TopicService } from './topic.service';

describe('TopicService', () => {
  let service: TopicService; let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(TopicService); http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('GET /topics?domainId=2', () => {
    service.getTopics(2).subscribe(t => expect(t.length).toBe(1));
    const req = http.expectOne(r => r.url.endsWith('/topics')); expect(req.request.method).toBe('GET'); expect(req.request.params.get('domainId')).toBe('2');
    req.flush([makeTopic()]);
  });
  it('POST /topics', () => {
    const { id, ...body } = makeTopic();
    service.addTopic(body).subscribe();
    const req = http.expectOne(r => r.url.endsWith('/topics')); expect(req.request.method).toBe('POST'); req.flush({ id: 9, ...body });
  });
  it('PATCH puis DELETE /topics/:id', () => {
    service.updateTopic(1, { difficulty: 'moyen' }).subscribe();
    const patch = http.expectOne(r => r.url.endsWith('/topics/1')); expect(patch.request.method).toBe('PATCH'); patch.flush(makeTopic({ difficulty: 'moyen' }));
    service.deleteTopic(1).subscribe();
    const del = http.expectOne(r => r.url.endsWith('/topics/1')); expect(del.request.method).toBe('DELETE'); del.flush({});
  });
  it('getQuiz retourne le premier quiz du sujet', () => {
    service.getQuiz(1).subscribe(q => expect(q?.id).toBe(5));
    http.expectOne(r => r.url.endsWith('/quizzes')).flush([{ id: 5, topicId: 1, questions: [] }]);
  });
});
